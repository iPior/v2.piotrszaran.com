import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import preact from '@astrojs/preact';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Archived at v2.piotrszaran.com; the current site is www.piotrszaran.com.
  site: 'https://v2.piotrszaran.com',
  output: 'static',
  adapter: vercel(),
  integrations: [
    mdx(),
    sitemap(),
    preact(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
