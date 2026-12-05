import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { defineConfig } from 'vite';

const packagesRoot = path.resolve(__dirname, '../../packages');

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  worker: {
    format: 'es',
  },
  resolve: {
    alias: {

      'fastcalc/ir': path.resolve(packagesRoot, 'fastcalc/dist/ir/index.js'),
      'fastcalc/svg': path.resolve(packagesRoot, 'fastcalc/dist/drivers/svg/index.js'),
      'fastcalc/canvas': path.resolve(packagesRoot, 'fastcalc/dist/drivers/canvas/index.js'),
      'fastcalc/themes': path.resolve(packagesRoot, 'fastcalc/dist/themes/index.js'),
      'fastcalc/errors': path.resolve(packagesRoot, 'fastcalc/dist/errors/index.js'),
      'fastcalc/serialization': path.resolve(packagesRoot, 'fastcalc/dist/serialization/index.js'),
      'fastcalc/types': path.resolve(packagesRoot, 'fastcalc/dist/types/index.js'),
      fastcalc: path.resolve(packagesRoot, 'fastcalc/dist/index.js'),
    },
  },
});
