import { SITE_URL } from '../lib/site.js';
// Las páginas de cuenta usan noindex. No se bloquean aquí porque Google necesita leerlas para respetarlo.
export function GET() {
  return new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
  );
}
