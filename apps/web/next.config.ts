import type { NextConfig } from "next";
import path from "node:path";

// Dependencies are installed at the repository root (npm workspaces).
const repoRoot = path.resolve(__dirname, "../..");

const nextConfig: NextConfig = {
  turbopack: {
    root: repoRoot,
  },
  outputFileTracingRoot: repoRoot,

  // WordPress addresses all end in a slash (/about/), so keep them that way.
  trailingSlash: true,

  // Let phones and tablets on the same home or office wifi use the preview
  // (npm run dev:web), to check pages on a real phone. Preview only.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "*.local"],

  images: {
    qualities: [75],
  },

  // Old WordPress addresses that no longer have their own page.
  async redirects() {
    return [
      { source: "/home/", destination: "/", permanent: true },
      { source: "/category/:path*", destination: "/blog/", permanent: true },
      { source: "/tag/:path*", destination: "/blog/", permanent: true },
      { source: "/author/:path*", destination: "/about/", permanent: true },
      // Team pages live at /team/<name>/, as on WordPress. WordPress used
      // "becky-halford" for Rebecca.
      { source: "/team", destination: "/about/", permanent: true },
      { source: "/team/becky-halford", destination: "/team/rebecca-halford/", permanent: true },
      { source: "/feed/", destination: "/blog/", permanent: false },
      // WordPress (and Yoast) sitemap addresses that search engines may
      // still have saved.
      { source: "/wp-sitemap.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/:type(post|page|category)-sitemap.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/wp-admin/:path*", destination: "/", permanent: false },
      { source: "/wp-login.php", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
