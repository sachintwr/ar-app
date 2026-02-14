import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ['local-origin.dev', '*.local-origin.dev', "https://lobed-nektonic-franco.ngrok-free.dev"],
};

export default nextConfig;
