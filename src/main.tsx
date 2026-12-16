import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/style.css';
import { App } from './App';
import type { Lang } from './i18n/types';

const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('Elemento #root não encontrado');

// O idioma vem do atributo data-lang do HTML (index.html = pt, en/index.html = en).
const lang: Lang = rootEl.dataset.lang === 'en' ? 'en' : 'pt';

createRoot(rootEl).render(
  <StrictMode>
    <App lang={lang} />
  </StrictMode>,
);
