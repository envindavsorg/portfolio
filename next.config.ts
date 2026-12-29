import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  experimental: { globalNotFound: true },
  // Des fichiers, sans serveur : `pnpm build` les dépose dans out/.
  output: "export",
  reactStrictMode: true,
};

export default nextConfig;
