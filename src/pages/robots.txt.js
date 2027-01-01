import { SITE_URL } from '../lib/site.js';
export function GET() {
  return new Response(
    `User-agent: *\nAllow: /\nDisallow: /auth/\nDisallow: /login\nDisallow: /registro\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
  );
}
