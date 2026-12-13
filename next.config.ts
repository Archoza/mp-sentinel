import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/mp-sentinel',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
