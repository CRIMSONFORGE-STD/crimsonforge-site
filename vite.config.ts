import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Duas entradas HTML (/ em português e /en/ em inglês). Cada uma monta o mesmo
// <App> com um idioma diferente. `base: './'` deixa o build funcionar em
// qualquer hospedagem estática, inclusive em subpastas.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5173 },
  build: {
    rollupOptions: {
      input: {
        pt: 'index.html',
        en: 'en/index.html',
      },
    },
  },
});
