import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

export { gsap };
export const motionAllowed = '(prefers-reduced-motion: no-preference)';

export function useSmoothScroll() {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(`${motionAllowed} and (hover: hover) and (pointer: fine)`, () => {
      const lenis = new Lenis({ autoRaf: false, syncTouch: false, lerp: 0.14 });
      const tick = (seconds) => lenis.raf(seconds * 1000);

      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.lagSmoothing(0);
      gsap.ticker.add(tick);

      return () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    });
    return () => media.revert();
  }, []);
}

export function attachPointerTilt(surface, target, strength) {
  const pitch = gsap.quickTo(target, 'rotationX', { duration: 0.45, ease: 'power3.out' });
  const yaw = gsap.quickTo(target, 'rotationY', { duration: 0.45, ease: 'power3.out' });

  function move(event) {
    if (event.pointerType !== 'mouse') return;
    const box = surface.getBoundingClientRect();
    pitch((0.5 - (event.clientY - box.top) / box.height) * strength);
    yaw(((event.clientX - box.left) / box.width - 0.5) * strength);
  }

  function center() {
    pitch(0);
    yaw(0);
  }

  surface.addEventListener('pointermove', move);
  surface.addEventListener('pointerleave', center);
  return () => {
    surface.removeEventListener('pointermove', move);
    surface.removeEventListener('pointerleave', center);
  };
}
