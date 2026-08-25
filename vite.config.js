import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'phase-simulate': ['./src/components/phases/simulate/StationA_Blocks.jsx'],
          'phase-play': ['./src/components/phases/PlayPhase.jsx'],
        },
      },
    },
  },
});
