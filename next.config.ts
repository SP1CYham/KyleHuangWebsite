import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // github pages can't run a server, so build plain files into out/
  output: 'export',
  reactCompiler: true,
  // otherwise `next dev` adds an AGENTS.md to the repo
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
