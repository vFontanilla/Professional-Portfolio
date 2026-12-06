import { useEffect, useRef } from 'react';

export default function PointerHalo() {
  const haloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const halo = haloRef.current;
    if (!halo) return;
    const hide = () => { halo.hidden = true; };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') {
        hide();
        return;
      }
      halo.style.transform = 'translate3d(' + event.clientX + 'px, ' + event.clientY + 'px, 0)';
      halo.hidden = false;
    };
    const viewport = document.documentElement;
    viewport.addEventListener('pointermove', move, { passive: true });
    viewport.addEventListener('pointerleave', hide);
    viewport.addEventListener('pointercancel', hide);
    document.addEventListener('keydown', hide);
    window.addEventListener('blur', hide);
    return () => {
      viewport.removeEventListener('pointermove', move);
      viewport.removeEventListener('pointerleave', hide);
      viewport.removeEventListener('pointercancel', hide);
      document.removeEventListener('keydown', hide);
      window.removeEventListener('blur', hide);
    };
  }, []);

  return <div ref={haloRef} className="pointer-halo" aria-hidden="true" hidden />;
}
