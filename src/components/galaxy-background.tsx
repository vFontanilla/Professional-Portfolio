import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';

const starTile = 326;

export default function GalaxyBackground() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let frame = 0;

    const render = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      // Wrap each star plane by exactly one texture tile for uninterrupted travel.
      scene.style.setProperty('--far-y', -(y * 0.12 % starTile) + 'px');
      scene.style.setProperty('--near-y', -(y * 0.42 % starTile) + 'px');
      scene.style.setProperty('--nebula-y', -48 * Math.tanh(y / 1300) + 'px');
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    const syncPreference = () => {
      window.removeEventListener('scroll', schedule);
      window.cancelAnimationFrame(frame);
      frame = 0;
      if (motion.matches) {
        render();
        window.addEventListener('scroll', schedule, { passive: true });
      } else {
        for (const name of ['--far-y', '--near-y', '--nebula-y']) scene.style.removeProperty(name);
      }
    };

    syncPreference();
    motion.addEventListener('change', syncPreference);
    return () => {
      motion.removeEventListener('change', syncPreference);
      window.removeEventListener('scroll', schedule);
      window.cancelAnimationFrame(frame);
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
