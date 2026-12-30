import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import NoiseGrad from './NoiseGrad';

//icons
import { FaYoutube } from 'react-icons/fa';
import { AiFillInstagram } from 'react-icons/ai';
import { IoLogoGithub } from 'react-icons/io';
import { FaLinkedin } from 'react-icons/fa';
import { FaTiktok } from 'react-icons/fa';
import { FaDiscord } from 'react-icons/fa';
import { FaRedditAlien } from 'react-icons/fa';
import { FaItchIo } from 'react-icons/fa';

function iconFunc(num = 1) {
  switch (num) {
    case 0:
      return <FaYoutube className="h-6 w-6" />;
    case 1:
      return <AiFillInstagram className="h-6 w-6" />;
    case 2:
      return <IoLogoGithub className="h-6 w-6" />;
    case 3:
      return <FaLinkedin className="h-6 w-6" />;
    case 4:
      return <FaTiktok className="h-5 w-5" />;
    case 5:
      return <FaDiscord className="h-6 w-6" />;
    case 6:
      return <FaRedditAlien className="h-6 w-6" />;
    case 7:
      return <IoLogoGithub className="h-6 w-6" />;
    case 8:
      return <FaItchIo className="h-6 w-6" />;
  }
}

// label is what screen readers say, and what shows when hovering the icon
function icon(to = '', index = 1, label = '') {
  return (
    <Link target="_blank" href={to} className="mx-2 align-middle" aria-label={label} title={label}>
      {iconFunc(index)}
    </Link>
  );
}

const noSubscribe = () => () => {};

function Footer() {
  const year = useSyncExternalStore(
    noSubscribe,
    () => new Date().getFullYear(),
    () => null,
  );

  return (
    <NoiseGrad
      className="bg-shadow text-midtone flex w-full flex-col p-4 md:flex-row"
      direction="to top"
      color="var(--color-accent2)"
      xtraOpacity={0}
      percent={50}
    >
      <div className="flex flex-row">
        {icon('https://www.youtube.com/@SPICYham', 0, 'YouTube') /*youtube*/}
        {icon('https://www.instagram.com/sp1cy_ham', 1, 'Instagram') /*insta*/}
        {icon('https://discord.gg/MD26m85Qq5', 5, 'Discord') /*discord*/}
        {icon('https://sp1cyham.itch.io/', 8, 'itch.io') /*itchio*/}
        {icon('https://github.com/SP1CYham', 2, 'GitHub') /*github*/}
        {icon('https://www.linkedin.com/in/kyle-huang-cs/', 3, 'LinkedIn') /*linkedin*/}
      </div>

      {/*
      
      {icon('https://www.tiktok.com/@sp1cyham', 4) tiktok}
      {icon('https://www.reddit.com/user/BR0COL1/', 6) reddit}
      */}

      <p className="mt-2 mr-2 ml-2 flex-1 md:mt-0 md:text-right">
        {' '}
        kyle huang / spicyham studios {year}
      </p>
    </NoiseGrad>
  );
}

export default Footer;
