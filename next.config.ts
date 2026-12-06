import type { NextConfig } from 'next';

const isExport = process.env.NEXT_OUTPUT === 'export';

const nextConfig: NextConfig = {
  // Every route is pre-rendered, so the same build can also be shipped as
  // static files (NEXT_OUTPUT=export npm run build) on a host without Node.
  ...(isExport ? { output: 'export' as const, trailingSlash: true, images: { unoptimized: true } } : {}),
  async redirects() {
    if (isExport) return [];
    return [{ source: '/', destination: '/en', permanent: false }];
  },
};

export default nextConfig;
