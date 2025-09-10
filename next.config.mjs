/** @type {import('next').NextConfig} */
const nextConfig = {
  crossOrigin: 'anonymous', // Add crossOrigin here
async headers() {
    return [
      {
        // Define the path for which you want to prevent caching.
        source: '/(.*)\\.m3u8$', 
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
