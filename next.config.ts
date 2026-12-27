import type { NextConfig } from 'next';
import createMDX from '@next/mdx';

const nextConfig: NextConfig = {
  // github pages can't run a server, so build plain files into out/
  output: 'export',
  reactCompiler: true,
  // otherwise `next dev` adds an AGENTS.md to the repo
  agentRules: false,
  experimental: { agentUpgrade: false },
};

// lets the entries in content/ be imported, along with the details between their --- lines
const withMDX = createMDX({
  options: { remarkPlugins: ['remark-frontmatter', 'remark-mdx-frontmatter'] },
});

export default withMDX(nextConfig);
