import adapter from '@sveltejs/adapter-static'; // or '-auto'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vitest/config';
import { sveltekit } from '@sveltejs/kit/vite';
import yaml from '@modyfi/vite-plugin-yaml';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    sveltekit({
      // Consult https://svelte.dev/docs/kit/integrations#preprocessors
      // for more information about preprocessors
      preprocess: vitePreprocess(),

      // version: {
      //   name: process.env.npm_package_version,
      // },
      paths: {
        base: '',
        // assets: '/',
        relative: false,
      },

      adapter: adapter({
        pages: 'build',
        assets: 'build',
        fallback: 'fallback.html',
        precompress: true,
        strict: true,
      }),
    }),
    yaml(),
    tailwindcss(),
  ],
  resolve: { preserveSymlinks: true },
  test: { include: ['src/**/*.{test,spec}.{js,ts}'] },
});
