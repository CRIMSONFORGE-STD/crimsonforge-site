import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Duas entradas HTML (/ em português e /en/ em inglês). Cada uma monta o mesmo
// <App> com um idioma diferente. `base: './'` deixa o build funcionar em
// qualquer hospedagem estática, inclusive em subpastas.
export default defineConfig({
  base: './',
  plugins: [react()],
  // usePolling: no Windows, o watcher nativo às vezes perde edições feitas por ferramentas externas
  server: { port: 5173, watch: { usePolling: true, interval: 250 } },
  build: {
    rollupOptions: {
      input: {
        pt: 'index.html',
        en: 'en/index.html',
      },
    },
  },
});
