import stairwayToTony from '../assets/stairway-to-tony-capa.webp';

/**
 * Capas dos jogos, na mesma ordem de `games.items` nos textos (pt.ts / en.ts).
 * Proporção 16:10 (1280×800). `null` mostra o espaço reservado até a capa chegar.
 */
export const GAME_COVERS: readonly (string | null)[] = [
  stairwayToTony, // Stairway to Tony
  null, // Red Moon Project (título provisório)
];
