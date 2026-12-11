import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  sassOptions: {
    loadPaths: [path.join(__dirname, 'src/styles').replace(/\\/g, '/')],
    additionalData: `@use 'abstracts' as *;`,
  },
};

export default nextConfig;
