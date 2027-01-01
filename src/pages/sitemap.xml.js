import { SITE_URL } from '../lib/site.js';
import studios from '../data/studios.json';

const escapeXml = (value) => value.replace(/[<>&'\"]/g, (char) => ({'<':'&lt;','>':'&gt;','&':'&amp;',"'":'&apos;','"':'&quot;'}[char]));

export function GET() {
  const pages = [
    { loc: `${SITE_URL}/` },
    { loc: `${SITE_URL}/cdmx` },
    { loc: `${SITE_URL}/guadalajara` },
    { loc: `${SITE_URL}/guia-retiros-yoga-mexico` },
    { loc: `${SITE_URL}/guia-yoga-mujeres-50-principiantes` },
    { loc: `${SITE_URL}/cdmx/roma-norte` },
    { loc: `${SITE_URL}/cdmx/polanco` },
    { loc: `${SITE_URL}/cdmx/del-valle` },
    { loc: `${SITE_URL}/guadalajara/americana` },
    ...studios.map((studio) => ({ loc: `${SITE_URL}/estudios/${studio.slug}`, lastmod: studio.verifiedAt }))
  ];
  const urls = pages.map(({ loc, lastmod }) => `<url><loc>${escapeXml(loc)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
}
