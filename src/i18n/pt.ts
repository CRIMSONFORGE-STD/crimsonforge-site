import type { Dict } from './types';

const memberTpl = (n: number) => ({
  photo: `Foto ${n}`,
  name: '[Nome]',
  role: '[Função]',
  bio: '[Uma frase sobre a pessoa e o que ela faz no estúdio.]',
});

export const pt: Dict = {
  nav: {
    ariaLabel: 'Principal',
    menuOpen: 'Abrir menu',
    menuClose: 'Fechar menu',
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
    lead: 'Estamos forjando nosso primeiro jogo. Acompanhe o desenvolvimento.',
    items: [
      {
        art: 'Arte em breve',
        status: 'Em desenvolvimento',
        name: 'Stairway to Tony',
        tagline:
          'Um jogo de plataforma 2D de precisão em homenagem aos cachorros: cada salto exige exatidão e cada queda é só mais uma tentativa.',
        meta: 'Plataforma de precisão 2D · PC',
        links: [],
      },
    ],
  },
  studio: {
    titleStart: 'Um estúdio feito de calor e',
    titleAccent: 'detalhe',
    p1: 'A logo da CrimsonForge mistura duas cores que se alternam, como chamas em movimento. É assim que pensamos nossos jogos: ritmo, contraste e uma identidade que você reconhece de longe.',
    p2: 'Fundado por Márcio Bueno, o estúdio nasceu de um sonho antigo: desenvolver jogos, movido pelo amor à indústria de videogames e pelas experiências incríveis que os jogos nos proporcionaram. No início, o estúdio era conduzido por Márcio e por André Ramos, amigos de longa data, e veio para encantar quem joga com seus projetos.',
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
    members: [
      { ...memberTpl(1), name: 'Márcio Bueno', role: 'Cofundador e Lead Developer/Artist' },
      { ...memberTpl(2), name: 'André Ramos', role: 'Cofundador e Lead Game Designer' },
    ],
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
