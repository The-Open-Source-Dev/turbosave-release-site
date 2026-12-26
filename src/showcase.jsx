import React, { useLayoutEffect, useRef } from 'react';
import { ArrowDown, ArrowRight, FolderOpen, Link2, SlidersHorizontal } from 'lucide-react';
import { attachPointerTilt, gsap, motionAllowed } from './animation.js';

export function Reveal({ children, className, delay = 0, onLoad = false }) {
  const panel = useRef(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add(motionAllowed, () => {
      const element = panel.current;
      gsap.from(element, {
        opacity: onLoad ? 0 : 0.65,
        y: onLoad ? 22 : 18,
        duration: 0.58,
        ease: 'power2.out',
        delay,
        clearProps: 'opacity,transform',
        scrollTrigger: onLoad ? undefined : { trigger: element, start: 'top 92%', once: true },
      });
    });
    return () => media.revert();
  }, [delay, onLoad]);

  return <div className={className} ref={panel}>{children}</div>;
}

export function Launch(props) {
  return <Reveal {...props} onLoad />;
}

function Desktop() {
  return (
    <div className="device desktop-position">
      <div className="desktop-frame">
        <img src="/media/windows.webp" width="1440" height="760" alt="TurboSave for Windows showing the download workspace" />
      </div>
    </div>
  );
}

function Phone() {
  return (
    <div className="device phone-position">
      <div className="phone-frame">
        <img src="/media/android.webp" width="412" height="915" alt="TurboSave for Android showing the home screen and Library tab" />
      </div>
    </div>
  );
}

export function AppPreview({ platform = 'both', scenic = false }) {
  const frame = useRef(null);
  useLayoutEffect(() => {
    const surface = frame.current;
    const media = gsap.matchMedia();
    media.add(motionAllowed, () => {
      gsap.from('.stage-launch', {
        opacity: 0,
        y: 64,
        rotationX: 44,
        rotationY: -40,
        scale: 0.78,
        duration: 1.15,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: { trigger: surface, start: 'top 94%', once: true },
      });
      gsap.to('.stage-scroll', {
        rotationX: -26,
        rotationY: 28,
        yPercent: -9,
        ease: 'none',
        scrollTrigger: { trigger: surface, start: 'center center', end: 'bottom top', scrub: true },
      });
      return attachPointerTilt(surface, surface.querySelector('.device-group'), 28);
    }, surface);
    return () => media.revert();
  }, []);

  return (
    <figure className={`preview preview-${platform}${scenic ? ' preview-scenic' : ''}`}>
      <div className="stage" ref={frame}>
        {scenic && <img className="stage-photo" src="/media/lake.webp" alt="" width="1280" height="1050" />}
        <div className="stage-orbits" aria-hidden="true"><i /><i /><i /></div>
        <div className="stage-launch spatial">
          <div className="stage-scroll spatial">
            <div className="device-group spatial">
              {platform !== 'android' && <Desktop />}
              {platform !== 'windows' && <Phone />}
              {platform === 'both' && <img className="stage-mark" src="/media/turbosave.svg" width="1024" height="1024" alt="" />}
            </div>
          </div>
        </div>
        <div className="stage-label">
          {platform === 'both' ? 'Windows / Android' : platform === 'windows' ? 'TurboSave for Windows' : 'TurboSave for Android'}
        </div>
      </div>
      <figcaption className="visually-hidden">Screenshots of the TurboSave app.</figcaption>
    </figure>
  );
}

export function WelcomeNote() {
  const section = useRef(null);
  useLayoutEffect(() => {
    const panel = section.current;
    const scene = panel.querySelector('.welcome-scene');
    const media = gsap.matchMedia();
    media.add(motionAllowed, () => {
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: panel, start: 'top 93%', end: 'bottom 18%', scrub: true },
      })
        .fromTo('.welcome-turn', { rotationX: 36, rotationY: -36, yPercent: 12 }, { rotationX: 0, rotationY: 0, yPercent: 0, duration: 0.56 }, 0)
        .to('.welcome-turn', { rotationX: -14, rotationY: 29, yPercent: -10, duration: 0.44 }, 0.56)
        .fromTo('.welcome-front', { z: 10 }, { z: 54, duration: 0.64 }, 0)
        .fromTo('.welcome-mark', { z: 14 }, { z: 104, duration: 0.72 }, 0);

      return attachPointerTilt(scene, scene.querySelector('.welcome-tilt'), 20);
    }, panel);
    return () => media.revert();
  }, []);

  return (
    <section id="welcome" className="welcome shell" ref={section} aria-labelledby="welcome-title">
      <Reveal className="welcome-copy">
        <h2 id="welcome-title">Welcome to<br /> TurboSave.</h2>
        <p>Check which sites TurboSave supports before you save your first file.</p>
        <a className="text-link" href="/supported-sites.html">Check supported sites <ArrowRight size={16} aria-hidden="true" /></a>
      </Reveal>
      <div className="welcome-scene" aria-hidden="true">
        <div className="welcome-turn spatial">
          <div className="welcome-tilt spatial">
            <div className="welcome-object">
              <div className="welcome-back" />
              <div className="welcome-middle" />
              <div className="welcome-front"><i /><i /><i /></div>
              <img className="welcome-mark" src="/media/turbosave.svg" width="96" height="96" alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const steps = [
  { Icon: Link2, title: 'Open a link', detail: 'Paste a public link in TurboSave or share it from another Android app.' },
  { Icon: SlidersHorizontal, title: 'Choose a format', detail: 'Review the video or audio formats available for that link.' },
  { Icon: FolderOpen, title: 'Save the file', detail: 'Pick a save location and play the file offline after it finishes.' },
];

export function ScrollWalkthrough() {
  const section = useRef(null);
  useLayoutEffect(() => {
    const panel = section.current;
    const items = [...panel.querySelectorAll('li')];
    const media = gsap.matchMedia();
    media.add(motionAllowed, () => {
      let active = items[0];
      active.classList.add('current-step');
      gsap.set('.walkthrough-rotation', { rotationY: -25, rotationX: 14 });
      gsap.set('.walkthrough-desktop', { xPercent: 5, yPercent: 9, scale: 0.94 });
      gsap.set('.walkthrough-phone', { xPercent: 9, yPercent: 3, z: -18 });
      gsap.timeline({
        defaults: { duration: 0.5, ease: 'none' },
        scrollTrigger: {
          trigger: panel,
          start: 'top top',
          end: () => panel.offsetHeight > window.innerHeight + 120 ? 'bottom bottom' : 'bottom 25%',
          scrub: true,
          onUpdate({ progress }) {
            const next = items[Math.min(Math.floor(progress * items.length), items.length - 1)];
            if (next === active) return;
            active.classList.remove('current-step');
            next.classList.add('current-step');
            active = next;
          },
        },
      })
        .to('.walkthrough-rotation', { rotationY: 24, rotationX: -17 }, 0)
        .to('.walkthrough-desktop', { xPercent: -16, yPercent: -5, scale: 0.84 }, 0)
        .to('.walkthrough-phone', { xPercent: -37, yPercent: -8, z: 112 }, 0)
        .to('.walkthrough-rotation', { rotationY: -12, rotationX: 8 }, 0.5)
        .to('.walkthrough-desktop', { xPercent: -5, yPercent: 1, scale: 1 }, 0.5)
        .to('.walkthrough-phone', { xPercent: -17, yPercent: 3, z: 32 }, 0.5);

      return () => active.classList.remove('current-step');
    }, panel);
    return () => media.revert();
  }, []);

  return (
    <section ref={section} id="walkthrough" className="walkthrough" aria-labelledby="walkthrough-title">
      <div className="walkthrough-sticky shell">
        <div className="walkthrough-copy">
          <h2 id="walkthrough-title">From link<br /> to offline.</h2>
          <ol>
            {steps.map(({ Icon, title, detail }) =>
              <li key={title}>
                <Icon size={18} aria-hidden="true" />
                <div><h3>{title}</h3><p>{detail}</p></div>
              </li>
            )}
          </ol>
          <p className="walkthrough-hint"><ArrowDown size={14} aria-hidden="true" /> Scroll through the workflow</p>
        </div>
        <div className="walkthrough-scene" aria-hidden="true">
          <div className="stage-orbits"><i /><i /><i /></div>
          <div className="spatial walkthrough-rotation">
            <div className="spatial walkthrough-desktop"><Desktop /></div>
            <div className="spatial walkthrough-phone"><Phone /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
