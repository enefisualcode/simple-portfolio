import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/projects/blastdesk", destination: "/projects/nefblast", permanent: true }];
  },
};

export default nextConfig;
