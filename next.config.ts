import type { NextConfig } from 'next';

const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  ...(isProd && {
    output: 'export',
    basePath: '/mp-sentinel',
  }),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
