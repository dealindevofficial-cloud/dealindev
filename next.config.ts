import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/p/offe-market-k7q3", destination: "/proposals/offe-market-k7q3.html" },
      { source: "/p/snag-sublets-m4x8", destination: "/proposals/snag-sublets-m4x8.html" },
      { source: "/p/bites-food-r2v9", destination: "/proposals/bites-food-r2v9.html" },
      { source: "/p/clockout-viss", destination: "/proposals/clockout-viss.html" },
      { source: "/p/rosie-2dib", destination: "/proposals/rosie-2dib.html" },
      { source: "/p/fight-app-ud1y", destination: "/proposals/fight-app-ud1y.html" },
      { source: "/p/rademploy-2knh", destination: "/proposals/rademploy-2knh.html" },
      { source: "/p/pure-zp94", destination: "/proposals/pure-zp94.html" },
      { source: "/p/freebuff-k7m2", destination: "/proposals/freebuff-k7m2.html" },
      { source: "/p/wally-health-p4x9", destination: "/proposals/wally-health-p4x9.html" },
      { source: "/p/aside-r3n8", destination: "/proposals/aside-r3n8.html" },
      { source: "/p/legion-health-t6q1", destination: "/proposals/legion-health-t6q1.html" },
      { source: "/p/marble-v8c5", destination: "/proposals/marble-v8c5.html" },
      { source: "/p/chariot-claims-h2w7", destination: "/proposals/chariot-claims-h2w7.html" },
      { source: "/p/facesign-b9d4", destination: "/proposals/facesign-b9d4.html" },
      { source: "/p/bob-m5k3", destination: "/proposals/bob-m5k3.html" },
      { source: "/p/toutix-y7f2", destination: "/proposals/toutix-y7f2.html" },
      { source: "/p/duet-n4s6", destination: "/proposals/duet-n4s6.html" },
      { source: "/p/agentcard-4w9w", destination: "/proposals/agentcard-4w9w.html" },
      { source: "/p/end-close-pmgy", destination: "/proposals/end-close-pmgy.html" },
      { source: "/p/unsiloed-w3so", destination: "/proposals/unsiloed-w3so.html" },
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
