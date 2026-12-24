import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fonts and logo read from disk by the story image route.
  outputFileTracingIncludes: {
    "/[lang]/reading/[slug]/story/[note]": ["./assets/fonts/**", "./public/images/main-logo.svg"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "covers.openlibrary.org",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "figma-alpha-api.s3.us-west-2.amazonaws.com",
      },
    ],
  },
};

export default nextConfig;