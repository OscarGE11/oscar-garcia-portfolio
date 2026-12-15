import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export interface MotionSceneBridge {
  setScrollProgress: (progress: number) => void;
  setSection: (sectionId: string) => void;
}

function installReveals() {
  const hero = document.querySelectorAll('[data-hero-reveal]');
  if (hero.length) gsap.timeline().from(hero, {
    y: 20, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity',
  });
  for (const element of document.querySelectorAll('[data-reveal]:not([data-hero-reveal],[data-stagger-item])')) {
    gsap.from(element, {
      y: 24, opacity: 0, duration: 0.75, ease: 'power3.out', clearProps: 'transform,opacity',
      scrollTrigger: { trigger: element, start: 'top 86%', once: true },
    });
  }
  for (const container of document.querySelectorAll('[data-stagger]')) {
    const children = container.querySelectorAll(':scope > [data-stagger-item]');
    if (children.length) gsap.from(children, {
      y: 22, opacity: 0, duration: 0.65, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity',
      scrollTrigger: { trigger: container, start: 'top 85%', once: true },
    });
  }
  for (const line of document.querySelectorAll('[data-line]')) {
    gsap.from(line, {
      scaleX: 0, transformOrigin: 'left center', duration: 0.85, ease: 'power3.out',
      clearProps: 'transform,transformOrigin', scrollTrigger: { trigger: line, start: 'top 88%', once: true },
    });
  }
}

function installHover() {
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  const tween = { duration: 0.34, ease: 'power3.out' };
  const clamp = gsap.utils.clamp(-1, 1);
  for (const el of document.querySelectorAll<HTMLElement>('[data-magnetic], [data-tilt]')) {
    const magnetic = el.hasAttribute('data-magnetic');
    const tilt = el.hasAttribute('data-tilt');
    const x = magnetic && gsap.quickTo(el, 'x', tween);
    const y = magnetic && gsap.quickTo(el, 'y', tween);
    if (tilt) gsap.set(el, { transformPerspective: 900, '--mx': '50%', '--my': '50%' });
    const rx = tilt && gsap.quickTo(el, 'rotationX', tween);
    const ry = tilt && gsap.quickTo(el, 'rotationY', tween);
    function update(horizontal: number, vertical: number) {
      if (x && y) { x(horizontal * 7); y(vertical * 7); }
      if (rx && ry) {
        rx(-vertical * 2.5);
        ry(horizontal * 2.5);
        el.style.setProperty('--mx', (50 + 50 * horizontal) + '%');
        el.style.setProperty('--my', (50 + 50 * vertical) + '%');
      }
    }
    el.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      const bounds = el.getBoundingClientRect();
      update(clamp((event.clientX - bounds.left) / Math.max(1, bounds.width) * 2 - 1),
        clamp((event.clientY - bounds.top) / Math.max(1, bounds.height) * 2 - 1));
    }, options);
    el.addEventListener('pointerleave', () => update(0, 0), options);
    el.addEventListener('pointercancel', () => update(0, 0), options);
  }
  return () => listeners.abort();
}

export function initMotion(scene?: MotionSceneBridge | null): () => void {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('header nav a[href^="#"]'));
  const previous = links.map(link => link.classList.contains('is-active'));
  const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'));
  function activate(section?: HTMLElement) {
    const id = section?.dataset.section || section?.id || 'hero';
    scene?.setSection(id);
    for (const link of links) link.classList.toggle('is-active', id !== 'hero' && link.hash === '#' + id);
  }
  const ctx = gsap.context(() => {
    ScrollTrigger.create({
      trigger: document.querySelector('main') ?? document.documentElement,
      start: 'top top', end: 'bottom bottom',
      onUpdate: self => scene?.setScrollProgress(self.progress),
      onRefresh: self => scene?.setScrollProgress(self.progress),
    });
    sections.forEach(section => {
      ScrollTrigger.create({
        trigger: section, start: 'top 52%', end: 'bottom 48%',
        onEnter: () => activate(section), onEnterBack: () => activate(section),
      });
    });
    activate(sections.filter(section => section.getBoundingClientRect().top <= window.innerHeight * 0.52).pop());
    media.add('(prefers-reduced-motion: no-preference)', installReveals);
    media.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', installHover);
  });
  return () => {
    media.revert();
    ctx.revert();
    links.forEach((link, index) => link.classList.toggle('is-active', previous[index]));
  };
}
