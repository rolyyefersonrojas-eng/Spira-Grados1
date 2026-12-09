// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://rolyyefersonrojas-eng.github.io',
  base: '/Spira-Grados1', 
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [
    sitemap(),
    icon()
  ]
});
