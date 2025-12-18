import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.mavenagi.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://chat.onmaven.app",
              "connect-src 'self' https://chat.onmaven.app",
              "frame-src https://chat.onmaven.app",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: https: https://www.mavenagi.com",
              "font-src 'self' data:",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
