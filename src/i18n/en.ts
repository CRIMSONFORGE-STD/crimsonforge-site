import type { Dict } from './types';
import { CONTACT_EMAIL } from '../data/links';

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
    switchText: 'PT',
    switchAria: 'Ler este site em português',
    switchLang: 'pt-BR',
  },
  brandLogoAlt: 'CrimsonForge Interactive logo',
  soon: 'Coming soon',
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
    lead: "We're forging our first games. Follow their development.",
    items: [
      {
        art: 'Art coming soon',
        artAlt: 'Tony, a white dog with a blue collar, looking up at a stairway of floating stones that rises toward a glowing light.',
        status: 'In development',
        name: 'Stairway to Tony',
        tagline:
          'A 2D precision platformer that pays tribute to dogs: every jump demands accuracy, and every fall is just another attempt.',
        meta: '2D precision platformer · PC',
        links: [],
      },
      {
        art: 'Art coming soon',
        status: 'In prototype',
        name: 'Red Moon Project',
        tagline:
          'A post-apocalyptic western boomer shooter with cosmic horror: survive ever-growing hordes in a desert where something fell from the sky and is warping reality.',
        meta: 'Horde FPS · PC · Working title',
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
    mascotAlt: 'Brasinha, the studio mascot: a glowing coal with a flame on its head, hammering hot iron on an anvil.',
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
      { ...memberTpl(1), name: 'Márcio Bueno', role: 'Co-Founder & Developer', bio: 'I love games and I want to contribute to the games industry. I enjoy many kinds of games, but RPG is without a doubt my favorite genre, and my favorite game franchise is Yakuza.' },
      { ...memberTpl(2), name: 'André Ramos', role: 'Co-Founder & Developer', bio: "I've played video games since I was a kid; it's a passion that has stayed with me since childhood. One day, I want to develop a game I can call my own. I'm also a big fan of RPGs." },
    ],
  },
  jobs: {
    title: 'Work with us',
    text: 'We have no open positions right now, but we always want to meet talented people. Send your portfolio and tell us what you would like to create with us.',
    cta: 'Send portfolio',
  },
  contact: {
    title: "Let's talk",
    text: 'Partnerships, press, publishing or jobs: write to the studio and we will reply as soon as we can.',
    follow: 'Follow the studio',
    form: {
      name: 'Your name',
      email: 'Email',
      message: 'Message',
      consentBefore: 'I have read and agree to the ',
      consentLink: 'Privacy Notice',
      consentAfter: '.',
      send: 'Send message',
      sending: 'Sending…',
      success: "Message sent! We'll reply soon.",
      errorBefore: "We couldn't send it right now. Please try again or write to ",
    },
  },
  footer: {
    rights: '© 2026 CrimsonForge Interactive. All rights reserved.',
    games: 'Games',
    studio: 'Studio',
    jobs: 'Work with us',
    contact: 'Contact',
    privacy: 'Privacy',
  },
  privacy: {
    title: 'Privacy Notice',
    updated: 'Last updated: December 15, 2026',
    sections: [
      {
        title: 'Who we are',
        paragraphs: [
          `This website is run by CrimsonForge Interactive, a video game studio. For anything about privacy and personal data, write to ${CONTACT_EMAIL}.`,
        ],
      },
      {
        title: 'What data we process',
        paragraphs: ['We only process what you choose to send us:'],
        list: [
          'Contact form and email: your name, email address and the content of your message. We use this only to reply to you.',
          'Browsing: this website does not use cookies, does not use analytics or advertising tools, and does not track what each visitor does. Text fonts are served by the site itself, with no requests to third parties.',
          'Technical logs: our hosting provider may keep technical access data, such as IP address and time of visit, for security and to run the service.',
        ],
      },
      {
        title: 'What we use it for and the legal basis',
        paragraphs: [
          "We use your data to read and answer messages, partnership proposals, press requests and job applications. The legal basis is your consent, given when you tick the box on the form, or your own request to contact the studio (Brazil's General Data Protection Law, LGPD, art. 7). We do not sell your data and do not use it for advertising.",
        ],
      },
      {
        title: 'Who we share it with',
        paragraphs: [
          "Only with those who make the site work: the hosting provider and the service that delivers form messages to the studio's email. They process the data only for that purpose.",
        ],
      },
      {
        title: 'How long we keep it',
        paragraphs: [
          'We keep messages for as long as needed to handle your contact and to meet legal obligations. You can ask us to delete them at any time.',
        ],
      },
      {
        title: 'Your rights',
        paragraphs: ['Under the LGPD (art. 18), you can ask at any time for:'],
        list: [
          'confirmation that we process your data, and access to it;',
          'correction of incomplete or outdated data;',
          'anonymization, blocking or deletion of data;',
          'portability, information about sharing, and withdrawal of consent.',
        ],
      },
      {
        title: 'How to exercise your rights',
        paragraphs: [
          `Write to ${CONTACT_EMAIL}. If you believe your data was handled improperly, you can also complain to Brazil's National Data Protection Authority (ANPD).`,
        ],
      },
      {
        title: 'Links to other sites',
        paragraphs: [
          'This site links to Steam, itch.io, Instagram, X, YouTube and Discord. Each has its own privacy policy, and we do not control what they do with your data.',
        ],
      },
      {
        title: 'Changes to this notice',
        paragraphs: ['If anything changes, we will update this page and the date at the top.'],
      },
    ],
  },
};
