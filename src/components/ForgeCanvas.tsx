import { useEffect, useRef } from 'react';
import { startForge } from '../lib/forge';

/**
 * Leito de carvão, brasas e faíscas (martelo em aço aquecido) atrás do topo da página.
 * O canvas ocupa o elemento pai, e as faíscas saem da base da <img> dentro dele.
 * Respeita prefers-reduced-motion, pausa com a aba oculta e fora da tela.
 */
export function ForgeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    const host = cv?.parentElement;
    if (!cv || !host) return;
    return startForge(cv, host);
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" />;
}
