// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://acond.nl',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
