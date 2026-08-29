import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // NOTE: Do NOT set `output: "standalone"` — that's for self-hosted Node.js
  // servers (Docker / VPS) and breaks Netlify's Next.js Runtime plugin.
  // Netlify auto-detects Next.js and converts API routes to Netlify Functions.
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
