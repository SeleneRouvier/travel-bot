import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    // @ts-expect-error - turbopack root might not be in types yet or experimental
    turbopack: {
      root: process.cwd(),
    },
  },
};

export default nextConfig;
