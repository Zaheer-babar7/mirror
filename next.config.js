/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:4000/:path*',
      },
      {
        source: '/work',
        destination: 'http://localhost:4000/work',
      },
      {
        source: '/work/:path*',
        destination: 'http://localhost:4000/work/:path*',
      },
      {
        source: '/work-assets/:path*',
        destination: 'http://localhost:4000/work-assets/:path*',
      },
    ];
  }


};

module.exports = nextConfig;
