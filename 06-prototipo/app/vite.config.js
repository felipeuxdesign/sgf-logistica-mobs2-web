import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('../..', import.meta.url));

// O app lê o mock e os recursos de fora dele (../../04-dados, ../../05-recursos, ../../02-telas/quadros.json),
// sem copiar: o mock é o contrato (06-prototipo/CLAUDE.md).
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@mock': fileURLToPath(new URL('../../04-dados/mock', import.meta.url)),
      '@recursos': fileURLToPath(new URL('../../05-recursos', import.meta.url)),
      '@ds-tokens': fileURLToPath(new URL('../../03-design-system', import.meta.url)),
      '@telas': fileURLToPath(new URL('../../02-telas', import.meta.url)),
      '@prototipo': fileURLToPath(new URL('..', import.meta.url)),
    },
  },
  // a tela de erro de compilação do Vite é global: um arquivo quebrado de uma tela tapava as fotos das outras
  server: { port: 5173, fs: { allow: [raiz] }, hmr: { overlay: false } },
  preview: { port: 4173 },
  build: { outDir: 'dist', chunkSizeWarningLimit: 4000 },
});
