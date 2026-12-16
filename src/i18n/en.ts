import type { Dict } from './types';

const memberTpl = (n: number) => ({
  photo: `Photo ${n}`,
  name: '[Name]',
  role: '[Role]',
  bio: '[One sentence about this person and what they do at the studio.]',
});

export const en: Dict = {
  nav: {
    ariaLabel: 'Main',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    games: 'Games',
    studio: 'Studio',
    process: 'Process',
    team: 'Team',
    cta: 'Get in touch',
    switchHref: '../',
    switchText: 'PT',
    switchAria: 'Ler este site em português',
    switchLang: 'pt-BR',
  },
  brandLogoAlt: 'CrimsonForge Interactive logo',
  hero: {
    titleStart: 'Games forged',
    titleAccent: 'in fire',
    text: 'CrimsonForge Interactive is a video game studio. We work every idea until it gains shape, weight and personality.',
    seeGames: 'See our games',
    contact: 'Contact us',
    logoAlt: 'CrimsonForge logo: red and white waves shaped like flames',
  },
  games: {
    title: 'Our games',
    lead: "We're forging our first game. Follow its development.",
    items: [
      {
        art: 'Art coming soon',
        status: 'In development',
        name: 'Stairway to Tony',
        tagline:
          'A 2D precision platformer that pays tribute to dogs: every jump demands accuracy, and every fall is just another attempt.',
        meta: '2D precision platformer · PC',
        links: [],
      },
    ],
  },
  studio: {
    titleStart: 'A studio built on heat and',
    titleAccent: 'detail',
    p1: 'The CrimsonForge logo blends two colors that alternate like flames in motion. That is how we think about our games: rhythm, contrast and an identity you recognize from afar.',
    p2: 'Founded by Márcio Bueno, the studio was born from a long-held dream: making games, driven by a love for the video game industry and the incredible experiences games have given us. In the beginning, the studio was led by Márcio and André Ramos, longtime friends, and it came to delight players with its projects.',
    pillars: [
      { title: 'Gameplay first', text: 'Every mechanic must be fun before it is pretty.' },
      { title: 'Strong identity', text: 'Art, sound and interface tell the same story.' },
      { title: 'We listen to players', text: 'Community feedback shapes every version.' },
      { title: 'Careful finish', text: 'We polish even the details few people notice.' },
    ],
  },
  process: {
    title: 'How we forge a game',
    steps: [
      { title: 'Heat', text: 'We explore ideas, references and the feeling the game should evoke.' },
      { title: 'Hammer', text: 'We build playable prototypes and test what really works.' },
      { title: 'Temper', text: 'Playtests with real players tune difficulty, pacing and clarity.' },
      { title: 'Polish', text: 'Art, sound, performance and launch get their final finish.' },
    ],
  },
  team: {
    title: 'Who forges',
    members: [
      { ...memberTpl(1), name: 'Márcio Bueno', role: 'Co-Founder & Lead Developer/Artist' },
      { ...memberTpl(2), name: 'André Ramos', role: 'Co-Founder & Lead Game Designer' },
    ],
  },
  jobs: {
    title: 'Work with us',
    text: 'We have no open positions right now, but we always want to meet talented people. Send your portfolio and tell us what you would like to create with us.',
    email: '[jobs@yourdomain.com]',
    cta: 'Send portfolio',
  },
  contact: {
    title: "Let's talk",
    text: 'Partnerships, press, publishing or jobs: write to the studio and we will reply as soon as we can.',
    email: '[contact@yourdomain.com]',
    follow: 'Follow the studio',
    form: {
      name: 'Your name',
      email: 'Email',
      message: 'Message',
      send: 'Send message',
      pending: 'This form is not connected to a sending service yet. Please write to the email address shown.',
    },
  },
  footer: {
    rights: '© 2026 CrimsonForge Interactive. All rights reserved.',
    games: 'Games',
    studio: 'Studio',
    jobs: 'Work with us',
    contact: 'Contact',
  },
};
