// @ts-check
import { defineConfig } from 'astro/config';

// site + base: adresa, na které web poběží na GitHub Pages.
// Při přechodu na vlastní doménu se změní jen tyto dva řádky.
export default defineConfig({
  site: 'https://michalstehlik.github.io',
  base: '/astro-site',
});
