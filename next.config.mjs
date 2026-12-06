/** @type {import('next').NextConfig} */
const pages = ["blog", "news", "projects", "careers", "contact", "our-story", "chairmans-message", "board-of-directors", "vision-mission-values", "group-overview", "privacy-policy", "construction", "piling", "transport", "steel"];

const nextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  async headers() {
    return [
      { source: "/assets/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=3600" }] },
      { source: "/:path*", headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Robots-Tag", value: "noindex" } // prototype: remove at launch
      ] }
    ];
  },
  /* Links shared from the old static prototype (…/contact.html, project.html?slug=…) keep working */
  async redirects() {
    const q = (from, to) => ({ source: from, has: [{ type: "query", key: "slug", value: "(?<slug>.+)" }], destination: to, permanent: true });
    return [
      { source: "/index.html", destination: "/", permanent: true },
      q("/project.html", "/projects/:slug"),
      q("/blog-post.html", "/blog/:slug"),
      q("/news-post.html", "/news/:slug"),
      { source: "/project.html", destination: "/projects", permanent: true },
      { source: "/blog-post.html", destination: "/blog", permanent: true },
      { source: "/news-post.html", destination: "/news", permanent: true },
      ...pages.map(p => ({ source: `/${p}.html`, destination: `/${p}`, permanent: true }))
    ];
  }
};

export default nextConfig;
