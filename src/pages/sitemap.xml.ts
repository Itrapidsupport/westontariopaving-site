// XML sitemap (NK 2026-12-03). Static pages + one URL per restored location page. 404 excluded.
import { locationPages } from '../data/locations.js';
const SITE = 'https://westontariopaving.com';
const core = ['', 'residential-asphalt-paving/', 'commercial-asphalt-paving/', 'gallery/', 'request-a-quote/', 'residential-commercial-paving-services/', 'contact-west-ontario-paving/', 'privacy-policy/', 'cookies-policy/'];
export function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const paths = [...core, ...locationPages.map((d: any) => `${d.slug}/`)];
  const pri = (p: string) => (p === '' ? '1.0' : p.endsWith('-policy/') ? '0.3' : '0.8');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...new Set(paths)].map((p) => `  <url><loc>${SITE}/${p}</loc><lastmod>${today}</lastmod><priority>${pri(p)}</priority></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
