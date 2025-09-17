const path = require('path');
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  experimental: { serverComponentsExternalPackages: ['@google/generative-ai'] },
  images: { unoptimized: true },
  env: { CUSTOM_KEY: process.env.GOOGLE_API_KEY },
  webpack: (config) => {
    config.resolve.alias = { ...(config.resolve.alias || {}), '@': path.join(__dirname) };
    return config;
  },
};
module.exports = nextConfig;
