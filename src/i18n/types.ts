export type Lang = 'pt' | 'en';
export type Page = 'home' | 'privacy';

export interface Game {
  /** Texto do espaço reservado, mostrado enquanto o jogo não tem capa. */
  art: string;
  /** Descrição da capa para leitores de tela (só para jogos com capa). */
  artAlt?: string;
  status: string;
  name: string;
  tagline: string;
  meta: string;
  /** Botões do card (Steam, itch.io, ...). Vazio enquanto o jogo não tem página de loja. */
  links: { label: string; href: string }[];
}

export interface Pillar {
  title: string;
  text: string;
}

export interface Step {
  title: string;
  text: string;
}

export interface Member {
  photo: string;
  name: string;
  role: string;
  bio: string;
}

export interface PrivacySection {
  title: string;
  paragraphs: string[];
  list?: string[];
}

/** Todos os textos visíveis do site. Se faltar uma chave em um idioma, o TypeScript avisa. */
export interface Dict {
  nav: {
    ariaLabel: string;
    menuOpen: string;
    menuClose: string;
    games: string;
    studio: string;
    process: string;
    team: string;
    cta: string;
    switchText: string;
    switchAria: string;
    switchLang: string;
  };
  brandLogoAlt: string;
  /** Selo exibido em links que ainda não existem. */
  soon: string;
  hero: {
    titleStart: string;
    titleAccent: string;
    text: string;
    seeGames: string;
    contact: string;
    logoAlt: string;
  };
  games: { title: string; lead: string; items: Game[] };
  studio: {
    titleStart: string;
    titleAccent: string;
    p1: string;
    p2: string;
    pillars: Pillar[];
  };
  process: { title: string; mascotAlt: string; steps: Step[] };
  team: { title: string; members: Member[] };
  jobs: { title: string; text: string; cta: string };
  contact: {
    title: string;
    text: string;
    follow: string;
    form: {
      name: string;
      email: string;
      message: string;
      consentBefore: string;
      consentLink: string;
      consentAfter: string;
      send: string;
      sending: string;
      success: string;
      errorBefore: string;
    };
  };
  footer: {
    rights: string;
    games: string;
    studio: string;
    jobs: string;
    contact: string;
    privacy: string;
  };
  privacy: {
    title: string;
    updated: string;
    sections: PrivacySection[];
  };
}
