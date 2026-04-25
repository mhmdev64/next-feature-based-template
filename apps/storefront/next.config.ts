import { NextConfig } from "next";
import { config } from "@/lib/config";

const nextConfig: NextConfig = {
  output: config.OUTPUT,
  experimental: {
    authInterrupts: true,
  },
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;
