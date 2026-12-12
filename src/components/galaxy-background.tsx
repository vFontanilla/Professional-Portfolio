import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';

const starTile = 326;

export default function GalaxyBackground() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const preference = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let disposed = false;
    let loading = false;
    let stop: (() => void) | undefined;

    async function syncMotion() {
      if (!preference.matches) {
        stop?.();
        stop = undefined;
        return;
      }
      if (loading || stop || !scene) return;
      loading = true;
      try {
        const { startGalaxyMotion } = await import('../galaxy-motion');
        if (!disposed && preference.matches) stop = startGalaxyMotion(scene, starTile);
      } catch {
        // The fully rendered portfolio remains usable if the optional chunk is offline.
      } finally {
        loading = false;
      }
    }

    // Let initial content and the LCP image finish loading before fetching motion.
    if (document.readyState === 'complete') void syncMotion();
    else window.addEventListener('load', syncMotion, { once: true });
    preference.addEventListener('change', syncMotion);
    return () => {
      disposed = true;
      preference.removeEventListener('change', syncMotion);
      window.removeEventListener('load', syncMotion);
      stop?.();
    };
  }, []);

  return (
    <div ref={sceneRef} className="galaxy-background" aria-hidden="true"
      style={{ '--star-tile': starTile + 'px' } as CSSProperties}>
      <div className="galaxy-nebula" />
      <div className="galaxy-stars galaxy-stars-distant" />
      <div className="galaxy-stars galaxy-stars-near" />
    </div>
  );
}
