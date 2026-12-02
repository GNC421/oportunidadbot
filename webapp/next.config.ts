import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Puerto fijo para desarrollo en Docker
  devIndicators: {
    buildActivity: true,
  },
};

export default nextConfig;
