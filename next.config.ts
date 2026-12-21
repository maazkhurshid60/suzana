import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The copy document specifies every URL with a trailing slash.
  trailingSlash: true,
  // This app sits inside the folder of the original Vite site, which has its own lockfile.
  turbopack: { root: __dirname },
  async redirects() {
    return [
      { source: '/work/cabernet-lane-residence/', destination: '/work/heaven-sent-acres/', statusCode: 301 },
      { source: '/work/hillside-restoration/', destination: '/work/erosion-tap-room-winery/', statusCode: 301 },
    ];
  },
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
};

export default nextConfig;
