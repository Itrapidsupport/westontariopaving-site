// Sitemap index (old SEOPress/Yoast-style URL) pointing at /sitemap.xml.
export function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap><loc>https://westontariopaving.com/sitemap.xml</loc><lastmod>${today}</lastmod></sitemap>\n</sitemapindex>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
