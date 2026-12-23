import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www\\.faddey\\.in" }],
        destination: "https://faddey.in/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
