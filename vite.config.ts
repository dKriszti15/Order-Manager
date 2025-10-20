import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      devOptions: { enabled: true },
      manifest: {
        name: 'WebshopOrders',
        short_name: 'WSO',
        description: 'Webshoporder manager app',
        theme_color: '#ffffff',
        icons: [
          {
            src: 'icon.png',
            sizes: '505x505',
            type: 'image/png',
          },
        ],
        screenshots: [
          {
            src: 'ss1.png',
            sizes: '1900x986',
            type: 'image/png',
            form_factor: 'wide',
          },
          {
            src: 'ss2.png',
            sizes: '832x932',
            type: 'image/png',
          },
        ],
      },
      workbox: {
        runtimeCaching: [
          {
            urlPattern: ({ request }) =>
              request.destination === 'script' || request.destination === 'style' || request.destination === 'image',
            handler: 'CacheFirst',
            options: {
              cacheName: 'cache',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
              },
            },
          },
        ],
      },
    }),
  ],
});
