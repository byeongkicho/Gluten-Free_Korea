/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dbbreghct/**",
      },
    ],
  },
  allowedDevOrigins: [
    "http://localhost",
    "http://127.0.0.1",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:13000",
    "http://127.0.0.1:13000",
    "http://100.101.209.15:3000",
  ],
  // Old place slugs (live 2026-03-10 to 03-21). public/_redirects never fired:
  // next-on-pages routes every path through _worker.js, which skips that file.
  async redirects() {
    const oldPlaceSlugs = [
      ["/place/place-1056359801", "/place/cucciolo-seoul"],
      ["/place/place-1434476104", "/place/ssal-tongdak-rice-fried-chicken-dangsan"],
      ["/place/place-1312707678", "/place/cafe-rebirths"],
      ["/place/place-1218176536", "/place/minimize-itaewon"],
      ["/place/place-1128289843", "/place/glunic"],
      ["/place/place-33489623", "/place/toujours-dolgama-village"],
      ["/place/place-1907181273", "/place/cafe-pepper"],
      ["/place/grain-seoul-1413655852", "/place/grain-seoul"],
      ["/place/sunny-bread-1142091847", "/place/sunny-bread"],
    ].map(([source, destination]) => ({ source, destination, statusCode: 301 }));
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.noglutenkorea.com" }],
        destination: "https://noglutenkorea.com/:path*",
        statusCode: 301,
      },
      ...oldPlaceSlugs,
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
        ],
      },
    ];
  },
};

export default nextConfig;
