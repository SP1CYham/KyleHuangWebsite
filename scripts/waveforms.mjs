// measures how loud every song in public/assets/music is over time, for the bars in MusicPlayer.
// runs by itself before `npm run dev` and `npm run build`

import { readdir, readFile, writeFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { MPEGDecoder } from 'mpg123-decoder';
import { OggVorbisDecoder } from '@wasm-audio-decoders/ogg-vorbis';

const BARS = 100;
const musicDir = new URL('../public/assets/music/', import.meta.url);
const outFile = new URL('../src/data/waveforms.json', import.meta.url);

// the two libraries name their "decode a whole file" method differently
const decoders = {
  '.mp3': { Decoder: MPEGDecoder, method: 'decode' },
  '.ogg': { Decoder: OggVorbisDecoder, method: 'decodeFile' },
};

async function decode(file) {
  const { Decoder, method } = decoders[extname(file).toLowerCase()];
  const decoder = new Decoder();
  await decoder.ready;
  try {
    const { channelData, samplesDecoded } = await decoder[method](
      await readFile(new URL(encodeURIComponent(file), musicDir)),
    );
    if (!samplesDecoded) throw new Error(`couldn't read any audio from ${file}`);
    return channelData.map((channel) => channel.subarray(0, samplesDecoded));
  } finally {
    decoder.free();
  }
}

// average loudness (RMS) of each slice of the song, scaled so the loudest slice is 1
function loudness(channels) {
  const length = channels[0].length;
  const levels = Array.from({ length: BARS }, (_, bar) => {
    const start = Math.floor((bar * length) / BARS);
    const end = Math.floor(((bar + 1) * length) / BARS);
    let sum = 0;
    for (const channel of channels) {
      for (let i = start; i < end; i++) sum += channel[i] * channel[i];
    }
    return Math.sqrt(sum / ((end - start) * channels.length || 1));
  });
  const max = Math.max(...levels) || 1;
  return levels.map((level) => Number((level / max).toFixed(2)));
}

const waveforms = {};
for (const file of (await readdir(musicDir)).sort()) {
  if (!decoders[extname(file).toLowerCase()]) {
    console.warn(`waveforms: skipped ${file}, only mp3 and ogg are supported`);
    continue;
  }
  waveforms[`/assets/music/${file}`] = loudness(await decode(file));
}

// one song per line
const lines = Object.entries(waveforms).map(
  ([src, levels]) => `  ${JSON.stringify(src)}: ${JSON.stringify(levels)}`,
);
await writeFile(outFile, `{\n${lines.join(',\n')}\n}\n`);
