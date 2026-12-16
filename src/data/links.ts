/** E-mail público do estúdio (contato e vagas). Troque aqui quando houver um e-mail com domínio próprio. */
export const CONTACT_EMAIL = 'crimsonforgestdio@gmail.com';

export interface ExternalLink {
  label: string;
  /** Endereço real. Use `null` enquanto o link não existir: o site mostra "Em breve" no lugar. */
  href: string | null;
}

/** Links externos. Para publicar um novo, troque o `null` pelo endereço. */
export const STORE_LINKS: readonly ExternalLink[] = [
  { label: 'Steam', href: null },
  { label: 'itch.io', href: null },
];

export const SOCIAL_LINKS: readonly ExternalLink[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/crimsonf0rg3' },
  { label: 'X', href: null },
  { label: 'YouTube', href: null },
  { label: 'Discord', href: null },
  ...STORE_LINKS,
];
