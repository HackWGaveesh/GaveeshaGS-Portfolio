import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    reportCompressedSize: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) {
            return undefined;
          }

          if (id.includes('@react-three') || id.includes('/three/') || id.includes('\\three\\')) {
            return 'hero-3d-vendor';
          }

          if (
            id.includes('gsap') ||
            id.includes('split-type') ||
            id.includes('lenis') ||
            id.includes('framer-motion')
          ) {
            return 'motion-vendor';
          }

          if (id.includes('lucide-react')) {
            return 'icons-vendor';
          }

          return undefined;
        },
      },
    },
    chunkSizeWarningLimit: 900,
  },
});
