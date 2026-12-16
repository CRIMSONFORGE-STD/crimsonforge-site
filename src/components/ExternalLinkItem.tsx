import type { ExternalLink } from '../data/links';

/** Link externo; sem endereço, vira uma caixinha "Em breve" (não clicável). */
export function ExternalLinkItem({
  link,
  soon,
  className = '',
}: {
  link: ExternalLink;
  soon: string;
  className?: string;
}) {
  if (link.href) {
    return (
      <a className={className} href={link.href} target="_blank" rel="noopener noreferrer">
        {link.label}
      </a>
    );
  }
  return (
    <span className={`${className} is-soon`.trim()}>
      {link.label}
      <small className="soon-tag">{soon}</small>
    </span>
  );
}
