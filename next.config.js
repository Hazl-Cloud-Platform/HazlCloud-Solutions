/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },
  // The studio page was retired; send old bookmarks and search results to the
  // page that used to link to it instead of a 404.
  async redirects() {
    return [{ source: '/startup/studio', destination: '/startup', permanent: true }]
  },
}
module.exports = nextConfig
