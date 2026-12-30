import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/**" }],
  },
  // Homely and LuxEstate each have their own root layout, so the 404 page lives in app/global-not-found.tsx.
  experimental: { globalNotFound: true },
};

export default nextConfig;
