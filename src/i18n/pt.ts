import type { Dict } from './types';

const gameTpl = (n: number) => ({
  art: `Arte do jogo ${n}`,
  status: '[Status do jogo]',
  name: `[Nome do jogo ${n}]`,
  tagline: '[Uma frase que explique o jogo e o que o torna único.]',
  meta: '[Gênero] · [Plataformas]',
});

const memberTpl = (n: number) => ({
  photo: `Foto ${n}`,
  name: '[Nome]',
  role: '[Função]',
  bio: '[Uma frase sobre a pessoa e o que ela faz no estúdio.]',
});

export const pt: Dict = {
  nav: {
    ariaLabel: 'Principal',
    games: 'Jogos',
    studio: 'Estúdio',
    process: 'Processo',
    team: 'Equipe',
    cta: 'Fale com a gente',
    switchHref: 'en/',
    switchText: 'EN',
    switchAria: 'Read this site in English',
    switchLang: 'en',
  },
  brandLogoAlt: 'Logo da CrimsonForge Interactive',
  hero: {
    titleStart: 'Jogos forjados',
    titleAccent: 'em brasa',
    text: 'A CrimsonForge Interactive é um estúdio de jogos digitais. Trabalhamos cada ideia até ela ganhar forma, peso e personalidade.',
    seeGames: 'Ver nossos jogos',
    contact: 'Entrar em contato',
    logoAlt: 'Logo da CrimsonForge: ondas vermelhas e brancas em forma de chama',
  },
  games: {
    title: 'Nossos jogos',
    lead: 'Os títulos do estúdio ficam aqui. Troque os textos entre colchetes e solte a arte de cada jogo no espaço indicado.',
    items: [gameTpl(1), gameTpl(2), gameTpl(3)],
  },
  studio: {
    titleStart: 'Um estúdio feito de calor e',
    titleAccent: 'detalhe',
    p1: 'A logo da CrimsonForge mistura duas cores que se alternam, como chamas em movimento. É assim que pensamos nossos jogos: ritmo, contraste e uma identidade que você reconhece de longe.',
    p2: '[Conte aqui a história do estúdio: quem fundou, de onde vocês vêm e o que querem entregar para quem joga.]',
    pillars: [
      { title: 'Jogabilidade primeiro', text: 'Cada mecânica precisa ser divertida antes de ser bonita.' },
      { title: 'Identidade forte', text: 'Arte, som e interface contam a mesma história.' },
      { title: 'Ouvimos quem joga', text: 'O feedback da comunidade molda cada versão.' },
      { title: 'Acabamento cuidadoso', text: 'Polimos até os detalhes que poucos notam.' },
    ],
  },
  process: {
    title: 'Como forjamos um jogo',
    steps: [
      { title: 'Aquecer', text: 'Exploramos ideias, referências e o sentimento que o jogo deve provocar.' },
      { title: 'Martelar', text: 'Montamos protótipos jogáveis e testamos o que funciona de verdade.' },
      { title: 'Temperar', text: 'Playtests com jogadores reais ajustam dificuldade, ritmo e clareza.' },
      { title: 'Polir', text: 'Arte, som, desempenho e lançamento recebem o acabamento final.' },
    ],
  },
  team: {
    title: 'Quem forja',
    members: [memberTpl(1), memberTpl(2), memberTpl(3)],
  },
  jobs: {
    title: 'Trabalhe conosco',
    text: 'No momento não temos vagas abertas, mas queremos conhecer gente talentosa. Mande seu portfólio e conte o que você gostaria de criar com a gente.',
    email: '[vagas@seudominio.com]',
    cta: 'Enviar portfólio',
  },
  contact: {
    title: 'Vamos conversar',
    text: 'Parcerias, imprensa, publicação ou vagas: escreva para o estúdio e responderemos o quanto antes.',
    email: '[contato@seudominio.com]',
    follow: 'Siga o estúdio',
    form: {
      name: 'Seu nome',
      email: 'E-mail',
      message: 'Mensagem',
      send: 'Enviar mensagem',
      pending: 'Este formulário ainda não está conectado a um serviço de envio. Escreva para o e-mail ao lado.',
    },
  },
  footer: {
    rights: '© 2026 CrimsonForge Interactive. Todos os direitos reservados.',
    games: 'Jogos',
    studio: 'Estúdio',
    jobs: 'Trabalhe conosco',
    contact: 'Contato',
  },
};
