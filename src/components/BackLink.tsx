'use client';

import Link from 'next/link';
import asset from '../asset';
import { Howl } from 'howler';

const clackSfx = new Howl({
  src: [asset('/assets/sfx/clack.mp3')],
});

export default function BackLink({ to, text }: { to: string; text: string }) {
  return (
    <div className="mt-3 mb-6 text-center">
      <Link href={to} scroll={false} onClick={() => clackSfx.play()}>
        <button>{text}</button>
      </Link>
    </div>
  );
}
