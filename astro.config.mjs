import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Configured for GitHub Pages project site: https://thanthanswe0310.github.io/than-than-swe-portfolio/
export default defineConfig({
  site: 'https://thanthanswe0310.github.io',
  base: '/than-than-swe-portfolio',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
});
