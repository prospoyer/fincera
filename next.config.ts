import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  /*
    /reviews, /faq and /tools/* were live and in the sitemap before the site
    was reorganised around the homepage. Permanent redirects send their link
    equity and any existing bookmarks to wherever that content now lives,
    rather than leaving indexed URLs to 404.
  */
  async redirects() {
    return [
      { source: "/reviews", destination: "/about#reviews", permanent: true },
      { source: "/faq", destination: "/#faq", permanent: true },
      { source: "/tools", destination: "/#tools", permanent: true },
      { source: "/tools/scope", destination: "/#tools", permanent: true },
      { source: "/tools/books-health", destination: "/#tools", permanent: true },
      { source: "/tools/close-date", destination: "/#tools", permanent: true },
    ];
  },
};

export default nextConfig;
