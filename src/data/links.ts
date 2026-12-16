/** E-mail público do estúdio (contato e vagas). Troque aqui quando houver um e-mail com domínio próprio. */
export const CONTACT_EMAIL = 'crimsonforgestdio@gmail.com';

/** Links externos. Troque pelos endereços reais do estúdio (hoje apontam para a página inicial de cada plataforma). */
export const STORE_LINKS = [
  { label: 'Steam', href: 'https://store.steampowered.com' },
  { label: 'itch.io', href: 'https://itch.io' },
] as const;

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'X', href: 'https://x.com' },
  { label: 'YouTube', href: 'https://youtube.com' },
  { label: 'Discord', href: 'https://discord.com' },
  ...STORE_LINKS,
] as const;
