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
      /*
        The /services index and its six detail pages were removed. They were
        indexed and linked, so each redirects to the homepage band that now
        carries that content rather than being left to 404.
      */
      { source: "/services", destination: "/#services", permanent: true },
      { source: "/pricing", destination: "/#pricing", permanent: true },
      { source: "/services/:slug", destination: "/#services", permanent: true },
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
