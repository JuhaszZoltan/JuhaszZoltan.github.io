import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://juhaszzoltan.github.io',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
