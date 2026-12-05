import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' để chạy được ở mọi đường dẫn GitHub Pages (…github.io/ten-repo/).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2019',
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          motion: ['framer-motion'],
          firebase: ['firebase/app', 'firebase/auth', 'firebase/firestore'],
        },
      },
    },
  },
});
