import type { NextConfig } from "next";
import path from "node:path";

// This app lives in apps/training inside an npm workspace. Dependencies are
// installed at the repository root, so both Turbopack and file tracing need
// to see the root, not just this folder.
const repoRoot = path.resolve(__dirname, "../..");

const nextConfig: NextConfig = {
  turbopack: {
    root: repoRoot,
  },
  outputFileTracingRoot: repoRoot,

  // The certificate PDF reads the Nunito files and the logo from disk at
  // request time. Those reads are dynamic, so tracing cannot spot them and the
  // files have to be pulled into the serverless bundle explicitly.
  outputFileTracingIncludes: {
    "/modules/[slug]/certificate/download": [
      "src/lib/certificate/fonts/**/*.ttf",
      "public/logo.png",
    ],
  },

  // Files in public/downloads are meant to be saved, not played in the
  // browser tab, so tell the browser to download them.
  async headers() {
    return [
      {
        source: "/downloads/:file*",
        headers: [{ key: "Content-Disposition", value: "attachment" }],
      },
    ];
  },
};

export default nextConfig;
