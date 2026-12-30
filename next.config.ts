import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Fully static export: `next build` writes the site to ./out
  output: 'export',
  // /bn/ is exported as bn/index.html so the Bengali page also works on hosts without extensionless URLs
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
