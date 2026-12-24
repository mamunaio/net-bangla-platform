/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The business profile is withdrawn until the client has a new one, so these are temporary.
  async redirects() {
    return ["/company-business-profile", "/documents/Business-Profile_Net-Bangla-Limited_2025_GENERAL.pdf"].map((source) => ({
      source,
      destination: "/about",
      permanent: false,
    }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
