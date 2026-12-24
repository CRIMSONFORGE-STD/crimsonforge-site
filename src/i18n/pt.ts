import type { Dict } from './types';
import { CONTACT_EMAIL } from '../data/links';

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
    switchText: 'EN',
    switchAria: 'Read this site in English',
    switchLang: 'en',
  },
  brandLogoAlt: 'Logo da CrimsonForge Interactive',
  soon: 'Em breve',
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
    lead: 'Estamos forjando nossos primeiros jogos. Acompanhe o desenvolvimento.',
    items: [
      {
        art: 'Arte em breve',
        artAlt: 'Tony, um cachorro branco de coleira azul, olhando para uma escada de pedras flutuantes que sobe em direção a uma luz.',
        status: 'Em desenvolvimento',
        name: 'Stairway to Tony',
        tagline:
          'Um jogo de plataforma 2D de precisão em homenagem aos cachorros: cada salto exige exatidão e cada queda é só mais uma tentativa.',
        meta: 'Plataforma de precisão 2D · PC',
        links: [],
      },
      {
        art: 'Arte em breve',
        status: 'Em protótipo',
        name: 'Red Moon Project',
        tagline:
          'Um boomer shooter de faroeste pós-apocalíptico com horror cósmico: sobreviva a hordas cada vez maiores num deserto onde algo caiu do céu e está deformando a realidade.',
        meta: 'FPS de hordas · PC · Título provisório',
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
    mascotAlt: 'Brasinha, o mascote do estúdio: um carvão em brasa com chama na cabeça, martelando ferro quente numa bigorna.',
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
      { ...memberTpl(1), name: 'Márcio Bueno', role: 'Cofundador e Desenvolvedor', bio: 'Amo jogos e minha vontade é contribuir com a indústria de games. Gosto de diversos tipos de jogos, mas sem dúvida RPG é meu gênero favorito e minha franquia de jogos favorita é Yakuza.' },
      { ...memberTpl(2), name: 'André Ramos', role: 'Cofundador e Desenvolvedor', bio: 'Jogo videogame desde pequeno; essa é uma paixão que me acompanha desde a infância. Tenho vontade de, um dia, desenvolver um jogo que possa chamar de meu. Além disso, sou um grande fã de jogos de RPG.' },
    ],
  },
  jobs: {
    title: 'Trabalhe conosco',
    text: 'No momento não temos vagas abertas, mas queremos conhecer gente talentosa. Mande seu portfólio e conte o que você gostaria de criar com a gente.',
    cta: 'Enviar portfólio',
  },
  contact: {
    title: 'Vamos conversar',
    text: 'Parcerias, imprensa, publicação ou vagas: escreva para o estúdio e responderemos o quanto antes.',
    follow: 'Siga o estúdio',
    form: {
      name: 'Seu nome',
      email: 'E-mail',
      message: 'Mensagem',
      consentBefore: 'Li e concordo com o ',
      consentLink: 'Aviso de Privacidade',
      consentAfter: '.',
      send: 'Enviar mensagem',
      sending: 'Enviando…',
      success: 'Mensagem enviada! Responderemos em breve.',
      errorBefore: 'Não foi possível enviar agora. Tente de novo ou escreva para ',
    },
  },
  footer: {
    rights: '© 2026 CrimsonForge Interactive. Todos os direitos reservados.',
    games: 'Jogos',
    studio: 'Estúdio',
    jobs: 'Trabalhe conosco',
    contact: 'Contato',
    privacy: 'Privacidade',
  },
  privacy: {
    title: 'Aviso de Privacidade',
    updated: 'Última atualização: 15 de dezembro de 2026',
    sections: [
      {
        title: 'Quem somos',
        paragraphs: [
          `Este site é mantido pela CrimsonForge Interactive, estúdio de jogos digitais. Para qualquer assunto sobre privacidade e dados pessoais, escreva para ${CONTACT_EMAIL}.`,
        ],
      },
      {
        title: 'Quais dados tratamos',
        paragraphs: [
          'Tratamos apenas o que você nos envia de forma voluntária:',
        ],
        list: [
          'Formulário de contato e e-mail: nome, endereço de e-mail e o conteúdo da mensagem. Usamos esses dados somente para responder você.',
          'Navegação: este site não usa cookies, não usa ferramentas de análise ou de publicidade e não acompanha o que cada visitante faz. As fontes de texto são servidas pelo próprio site, sem requisições a terceiros.',
          'Registros técnicos: o provedor de hospedagem pode guardar dados técnicos de acesso, como endereço IP e horário da visita, por segurança e para o funcionamento do serviço.',
        ],
      },
      {
        title: 'Para que usamos e em que base legal',
        paragraphs: [
          'Usamos seus dados para ler e responder mensagens, propostas de parceria, pedidos de imprensa e candidaturas. A base legal é o seu consentimento, dado ao marcar a caixa do formulário, ou o seu pedido de contato com o estúdio (Lei Geral de Proteção de Dados, LGPD, art. 7º). Não vendemos seus dados e não os usamos para publicidade.',
        ],
      },
      {
        title: 'Com quem compartilhamos',
        paragraphs: [
          'Apenas com quem faz o site funcionar: o provedor de hospedagem e o serviço que entrega as mensagens do formulário ao e-mail do estúdio. Eles tratam os dados só para essa finalidade.',
        ],
      },
      {
        title: 'Por quanto tempo guardamos',
        paragraphs: [
          'Guardamos as mensagens pelo tempo necessário para atender ao seu contato e para cumprir obrigações legais. Você pode pedir a exclusão a qualquer momento.',
        ],
      },
      {
        title: 'Seus direitos',
        paragraphs: [
          'Pela LGPD (art. 18), você pode pedir, a qualquer momento:',
        ],
        list: [
          'confirmação de que tratamos seus dados e acesso a eles;',
          'correção de dados incompletos ou desatualizados;',
          'anonimização, bloqueio ou eliminação dos dados;',
          'portabilidade, informação sobre compartilhamento e revogação do consentimento.',
        ],
      },
      {
        title: 'Como exercer seus direitos',
        paragraphs: [
          `Escreva para ${CONTACT_EMAIL}. Se achar que seus dados foram tratados de forma inadequada, você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).`,
        ],
      },
      {
        title: 'Links para outros sites',
        paragraphs: [
          'Este site tem links para Steam, itch.io, Instagram, X, YouTube e Discord. Cada um tem a própria política de privacidade, e não controlamos o que fazem com seus dados.',
        ],
      },
      {
        title: 'Mudanças neste aviso',
        paragraphs: [
          'Se algo mudar, atualizamos esta página e a data no topo.',
        ],
      },
    ],
  },
};
