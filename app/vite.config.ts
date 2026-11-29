import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import legacy from '@vitejs/plugin-legacy';
import { VitePWA } from 'vite-plugin-pwa';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Zwei Versionen:
//  - "vite build"                → dist/          Server-Version (PWA, offline nach erstem Öffnen)
//  - "vite build --mode offline" → dist-offline/  eine einzige HTML-Datei mit allen Bildern
export default defineConfig(({ mode }) => {
  const offline = mode === 'offline';
  const assetsOffline = fileURLToPath(new URL('./src/assets.offline.ts', import.meta.url));

  if (offline) {
    return {
      base: './',
      define: { __OFFLINE__: 'true' },
      resolve: { alias: [{ find: /^\.\/assets$/, replacement: assetsOffline }, { find: /^\.\.\/assets$/, replacement: assetsOffline }] },
      publicDir: false,
      build: {
        outDir: 'dist-offline',
        target: ['es2017', 'safari12'],
        assetsInlineLimit: 100000000,
        chunkSizeWarningLimit: 50000,
        cssCodeSplit: false
      },
      plugins: [viteSingleFile({ removeViteModuleLoader: true })]
    };
  }

  return {
    base: './',
    define: { __OFFLINE__: 'false' },
    build: { outDir: 'dist', target: 'es2017', assetsInlineLimit: 0, chunkSizeWarningLimit: 1500 },
    plugins: [
      // Altes iPad: ältere Safari-Versionen
      legacy({ targets: ['defaults', 'safari >= 12', 'ios >= 12', 'android >= 7'] }),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: false,
        includeAssets: [ 'icons/*.png', 'icons/*.svg', 'private.enc.json'],
        manifest: {
          name: 'London 2027 – Familien-Reiseführer',
          short_name: 'London 2027',
          description: 'Unser Reiseführer für London, 21.–26. März 2027',
          lang: 'de',
          start_url: './#/heute',
          scope: './',
          display: 'standalone',
          orientation: 'any',
          background_color: '#F5F4F0',
          theme_color: '#1D2B4F',
          icons: [
            { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
            { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
          ]
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,json,svg,png,jpg,webp,woff2}'],
        globIgnores: ['**/london-2027-offline.html', '**/images/bm.jpg', '**/images/sm.jpg'],
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          navigateFallback: 'index.html',
          runtimeCaching: [
            {
              // OpenFreeMap: Stile, Kacheln, Schriften – für unterwegs zwischenspeichern
              urlPattern: /^https:\/\/tiles\.openfreemap\.org\//,
              handler: 'CacheFirst',
              options: { cacheName: 'openfreemap', expiration: { maxEntries: 600, maxAgeSeconds: 60 * 60 * 24 * 30 } }
            }
          ]
        }
      })
    ]
  };
});
