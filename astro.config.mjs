// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://quillraven.github.io',
  base: '/blood_and_goo',
  trailingSlash: 'always',
  redirects: { '/items': '/alchemy' },
});
