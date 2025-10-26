import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '**'
      }
    ],
    minimumCacheTTL: 60 * 60 * 24 * 365 // 1 year
  }
};

export default nextConfig;
