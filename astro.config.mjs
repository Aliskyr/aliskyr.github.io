// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages: the deploy workflow sets BASE_PATH automatically.
// "/" for a <user>.github.io repo, "/<repo-name>" for any other repo name.
export default defineConfig({
  site: process.env.SITE_URL || 'https://aliskyr.github.io',
  base: process.env.BASE_PATH || '/',
  // Keep scripts and styles in separate files so a strict Content Security Policy works.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
