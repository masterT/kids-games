import { defineConfig } from 'vite';

// Relative base: the game works under any sub-path (GitHub Pages /<repo>/<slug>/).
// No inlining: Phaser's SVG loader can't read Vite's non-base64 data URLs for our art.
export default defineConfig({ base: './', build: { assetsInlineLimit: 0 } });
