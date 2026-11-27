import { fileURLToPath, URL } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function resolveSiteOrigin(): string {
  const raw =
    process.env.VITE_SITE_URL ||
    (process.env.VERCEL_ENV === 'production'
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
      : process.env.VERCEL_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL);

  if (!raw) return '';
  const withProtocol = raw.startsWith('http') ? raw : `https://${raw}`;
  return withProtocol.replace(/\/+$/, '');
}

function socialShareMetadataPlugin(): Plugin {
  return {
    name: 'krevo-social-share-metadata',
    transformIndexHtml(html) {
      const origin = resolveSiteOrigin();
      if (!origin) return html;

      const updated = html
        .replace(/content="\/og-share\.jpg"/g, `content="${origin}/og-share.jpg"`)
        .replace(/"image": "\/og-share\.jpg"/g, `"image": "${origin}/og-share.jpg"`)
        .replace(/"logo": "\/krevo-logo\.jpg"/g, `"logo": "${origin}/krevo-logo.jpg"`)
        .replace(
          '"name": "Krevo Media",',
          `"name": "Krevo Media",\n        "url": "${origin}/",`,
        )
        .replace(
          '<meta property="og:image:type"',
          `<meta property="og:url" content="${origin}/" />\n    <meta property="og:image:secure_url" content="${origin}/og-share.jpg" />\n    <link rel="canonical" href="${origin}/" />\n    <meta property="og:image:type"`,
        );

      return updated;
    },
  };
}

export default defineConfig({
  plugins: [react(), socialShareMetadataPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks: {
          'three-core': ['three'],
          'r3f-ecosystem': ['@react-three/fiber', '@react-three/drei'],
          gsap: ['gsap', 'lenis'],
        },
      },
    },
  },
});
