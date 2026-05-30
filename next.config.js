/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['*.vercel.app'],
  },
  env: {
    NEXT_PUBLIC_WEB3_PROJECT_ID: 'f523ce22bed6a9a2acc600cadd1473c5',
  },
}

module.exports = nextConfig