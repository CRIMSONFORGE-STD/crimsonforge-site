import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Fontes hospedadas no próprio site (nenhuma requisição ao Google)
import '@fontsource/big-shoulders-display/latin-800';
import '@fontsource/big-shoulders-display/latin-900';
import '@fontsource/manrope/latin-400';
import '@fontsource/manrope/latin-600';
import '@fontsource/manrope/latin-700';
import './styles/style.css';
import { App } from './App';
import type { Lang, Page } from './i18n/types';

const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('Elemento #root não encontrado');

// Idioma e página vêm dos atributos do HTML: <div id="root" data-lang="pt" data-page="home">
const lang: Lang = rootEl.dataset.lang === 'en' ? 'en' : 'pt';
const page: Page = rootEl.dataset.page === 'privacy' ? 'privacy' : 'home';

createRoot(rootEl).render(
  <StrictMode>
    <App lang={lang} page={page} />
  </StrictMode>,
);
