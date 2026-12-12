import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/p/offe-market-k7q3", destination: "/proposals/offe-market-k7q3.html" },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path(p|proposals)/:rest*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
