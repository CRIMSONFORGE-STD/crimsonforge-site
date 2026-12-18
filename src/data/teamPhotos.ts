import marcio from '../assets/marcio-bueno.webp';
import andre from '../assets/andre-ramos.webp';

/**
 * Fotos da equipe, na mesma ordem de `team.members` nos textos (pt.ts / en.ts).
 * `null` mostra o espaço reservado até a foto chegar.
 */
export const TEAM_PHOTOS: readonly (string | null)[] = [
  marcio, // Márcio Bueno
  andre, // André Ramos
];
