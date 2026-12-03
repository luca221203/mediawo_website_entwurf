import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.mediawo.de', // TODO: echte Domain eintragen
  // Skripte immer als eigene Dateien ausliefern (kein Inline-JS) → strenge Content-Security-Policy möglich
  vite: { build: { assetsInlineLimit: 0 } },
});
