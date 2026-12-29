export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/", "/curadoria/", "/curadoria-bianca"],
    },
    sitemap: "https://geooliveiraimoveis.com.br/sitemap.xml",
  };
}
