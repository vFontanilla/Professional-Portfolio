import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function startGalaxyMotion(scene: HTMLDivElement, tile: number) {
  const root = scene.parentElement!;
  const media = gsap.matchMedia();
  media.add({ desktop: '(min-width: 768px)', mobile: '(max-width: 767.99px)' }, (context) => {
    const distance = context.conditions?.desktop ? 1 : 0.5;
    const far = gsap.quickSetter(scene, '--far-y', 'px');
    const near = gsap.quickSetter(scene, '--near-y', 'px');
    const updateStars = () => {
      const y = Math.max(0, window.scrollY) * distance;
      far(-(y * 0.14 % tile));
      near(-(y * 0.48 % tile));
    };
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: updateStars, onRefresh: updateStars });
    updateStars();

    const hero = root.querySelector<HTMLElement>('#home')!;
    const orbit = hero.querySelector('.hero-orbit');
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
    })
      .to(scene, { '--nebula-y': -60 * distance + 'px', duration: 1 }, 0)
      .to(orbit, { y: 110 * distance, rotationZ: 24 * distance, rotationX: -16 * distance, duration: 1 }, 0);

    gsap.fromTo(root.querySelector('.walkthrough-edge'),
      { rotationX: -18 * distance, rotationY: 8 * distance, y: 22 * distance },
      { rotationX: 0, rotationY: 0, y: 0, ease: 'power1.out',
        scrollTrigger: { trigger: root.querySelector('.walkthrough-card'), start: 'top 95%', end: 'top 45%', scrub: true },
      });
    return () => {
      scene.style.removeProperty('--far-y');
      scene.style.removeProperty('--near-y');
    };
  });

  // Expanded roles, font swaps and wrapped content can change scroll distances.
  const resize = new ResizeObserver(() => ScrollTrigger.refresh());
  resize.observe(root);
  return () => {
    resize.disconnect();
    media.revert();
  };
}
