import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Entradas HTML: início e aviso de privacidade, em português (/) e inglês (/en/).
// Cada uma monta o mesmo <App> com idioma e página diferentes (atributos data-* do #root).
// `base: './'` deixa o build funcionar em qualquer hospedagem estática, inclusive em subpastas.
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
        ptPrivacy: 'privacidade/index.html',
        enPrivacy: 'en/privacy/index.html',
      },
    },
  },
});
