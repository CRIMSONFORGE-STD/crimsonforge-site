import type { Lang, Page } from './i18n/types';

/** Endereços relativos entre as páginas (o site funciona na raiz do domínio ou em subpasta). */
export interface Links {
  isHome: boolean;
  /** Página inicial do idioma atual */
  home: string;
  /** Aviso de privacidade do idioma atual */
  privacy: string;
  /** Mesma página no outro idioma */
  other: string;
  /** Link para uma seção da página inicial (#games, #contact, ...) */
  anchor: (id: string) => string;
}

// Estrutura de pastas: / , /privacidade/ , /en/ , /en/privacy/
const table: Record<Lang, Record<Page, { home: string; privacy: string; other: string }>> = {
  pt: {
    home: { home: './', privacy: 'privacidade/', other: 'en/' },
    privacy: { home: '../', privacy: './', other: '../en/privacy/' },
  },
  en: {
    home: { home: './', privacy: 'privacy/', other: '../' },
    privacy: { home: '../', privacy: './', other: '../../privacidade/' },
  },
};

export function getLinks(lang: Lang, page: Page): Links {
  const r = table[lang][page];
  const isHome = page === 'home';
  return {
    isHome,
    ...r,
    anchor: (id) => (isHome ? `#${id}` : `${r.home}#${id}`),
  };
}
