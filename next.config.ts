import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async rewrites() {
    // Strum Coach is a static Vite build in public/strum. Files there are served at their own
    // paths, but /strum on its own needs pointing at the app's index.html.
    return [{ source: "/strum", destination: "/strum/index.html" }];
  },
  async redirects() {
    const museumBaseUrl =
      process.env.MUSEUM_APP_URL ||
      "https://museum.franciscomoralespuente.com";

    return [
      {
        source: "/projects/3dmuseum",
        destination: museumBaseUrl,
        permanent: false,
      },
      {
        source: "/projects/3dmuseum/:path*",
        destination: `${museumBaseUrl}/:path*`,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
