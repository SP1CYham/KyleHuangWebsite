import { type ProjectCardProps } from '../components/ProjectCard';
import { type ArtProject } from './art';
import { codingEntry, otherCodingEntry } from './entries';

// every slug here becomes a page at /coding/<slug>, so a slug can only be used once in this file

export interface CodingProject extends ProjectCardProps {
  slug: string;
  tile: { title: string; text: string; img: string; flex: number };
}

export const codingProjects: CodingProject[] = [
  codingEntry('humptys-rise'),
  codingEntry('fly-snake'),
  codingEntry('circuit-breaker'),
  codingEntry('miwatch'),
  codingEntry('buckshot-mobile'),
  codingEntry('exposure'),
  codingEntry('friend-compass'),
];

// smaller projects, listed together at /coding/other
export const otherCodingProjects: ArtProject[] = [
  otherCodingEntry('woodlands-bathroom-simulator'),
  otherCodingEntry('landform-generator'),
  otherCodingEntry('return-to-pangea'),
  otherCodingEntry('taime'),
  otherCodingEntry('cut-in-pairs'),
  otherCodingEntry('physics-project'),
  otherCodingEntry('shoyu-the-tofu'),
];
