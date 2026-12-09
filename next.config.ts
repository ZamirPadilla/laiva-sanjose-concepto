import type { NextConfig } from "next";

// Empty locally; "/laiva-sanjose-concepto" on the GitHub Pages build.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath,
};

export default nextConfig;
