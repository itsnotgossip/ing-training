import type { NextConfig } from "next";
import path from "node:path";

// Dependencies are installed at the repository root (npm workspaces).
const repoRoot = path.resolve(__dirname, "../..");

const nextConfig: NextConfig = {
  turbopack: {
    root: repoRoot,
  },
  outputFileTracingRoot: repoRoot,
};

export default nextConfig;
