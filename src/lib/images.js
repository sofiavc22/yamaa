import { existsSync } from 'node:fs';
import { join } from 'node:path';

// Las fotos originales no cambian. `npm run fotos` genera versiones WebP en public/optimizadas;
// si una foto aún no la tiene, se usa la original.
const variant=(url,width)=>{
  const path=`/optimizadas${url.replace(/\.[a-z]+$/i,'')}-${width}.webp`;
  return existsSync(join(process.cwd(),'public',path)) ? path : null;
};
export const lightImage=(url)=>{
  const small=variant(url,640), large=variant(url,1600);
  return small && large ? {src:large,srcset:`${small} 640w, ${large} 1600w`} : {src:url};
};
