// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// Plain HTML + CSS — no Tailwind, no UI framework. Styling lives in
// src/styles/main.css as class-based rules. https://astro.build/config
export default defineConfig({
  integrations: [react()],
});
