import { defineConfig } from 'astro/config';
import { SITE_URL } from './src/lib/site.js';
export default defineConfig({
  output: 'static',
  site: SITE_URL
});
