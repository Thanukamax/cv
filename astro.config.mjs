// @ts-check
import { defineConfig } from 'astro/config';

// Project page on GitHub Pages: https://thanukamax.github.io/cv/
// If you later move this to its own user/subdomain, drop `base` and update `site`.
export default defineConfig({
  site: 'https://thanukamax.github.io',
  base: '/cv',
  trailingSlash: 'ignore',
});
