import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
      manifest: {
        name: 'JanSetu — जनसेतु',
        short_name: 'JanSetu',
        description: 'Civic Intelligence Platform for India',
        theme_color: '#1B2A6B',
        background_color: '#F7F9FC',
        display: 'standalone',
        orientation: 'portrait',
        scope: '/',
        start_url: '/',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/api\./,
            handler: 'NetworkFirst',
            options: { cacheName: 'api-cache', expiration: { maxEntries: 50, maxAgeSeconds: 300 } },
          },
          {
            urlPattern: /^https:\/\/.*\.cartocdn\.com\//,
            handler: 'CacheFirst',
            options: { cacheName: 'map-tiles', expiration: { maxEntries: 200, maxAgeSeconds: 86400 } },
          },
        ],
      },
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // React core — loaded first, cached long-term
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          // Heavy chart library — only loaded on Dashboard
          'vendor-recharts': ['recharts'],
          // Map library — only loaded on ComplaintMap / ComplaintDetail
          'vendor-leaflet': ['leaflet'],
          // Form + validation — shared across several pages
          'vendor-forms': ['react-hook-form', '@hookform/resolvers', 'zod'],
          // Firebase splits automatically via its subpath imports (firebase/app, firebase/auth)
          // State + i18n
          'vendor-utils': ['zustand', 'i18next', 'react-i18next', 'axios'],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },

});
