// Genera versiones WebP ligeras de las fotos autorizadas. Las originales no se modifican.
// Uso: npm run fotos
import { mkdir, readFile, stat } from 'node:fs/promises';
import { dirname } from 'node:path';
import sharp from 'sharp';

const studios = JSON.parse(await readFile('src/data/studios.json', 'utf8'));
const urls = [...new Set(studios.flatMap((studio) => (studio.images || []).filter((image) => image.authorized && image.url?.startsWith('/')).map((image) => image.url)))];
let before = 0, small = 0, large = 0;
for (const url of urls) {
  const source = `public${url}`;
  before += (await stat(source)).size;
  for (const width of [640, 1600]) {
    const target = `public/optimizadas${url.replace(/\.[a-z]+$/i, '')}-${width}.webp`;
    await mkdir(dirname(target), { recursive: true });
    const { size } = await sharp(source).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: width === 640 ? 74 : 78 }).toFile(target);
    if (width === 640) small += size; else large += size;
  }
}
const mb = (n) => (n / 1e6).toFixed(1) + ' MB';
console.log(`${urls.length} fotos: originales ${mb(before)}, 640 px ${mb(small)}, 1600 px ${mb(large)}`);
