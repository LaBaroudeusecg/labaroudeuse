import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // La home "/" porta alla versione italiana del sito.
    return [{ source: "/", destination: "/it", permanent: false }];
  },
};

export default nextConfig;
