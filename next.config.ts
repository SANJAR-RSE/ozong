import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,  // shu qatorni qo'shing
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;