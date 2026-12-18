import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export interface MotionSceneBridge {
  setScrollProgress: (progress: number) => void;
  setSection: (sectionId: string) => void;
}

function installReveals() {
  const hero = document.querySelectorAll('[data-hero-reveal]');
  if (hero.length) gsap.timeline().from(hero, {
    y: 8, opacity: 0, duration: 0.4, stagger: 0.04, ease: 'power3.out', clearProps: 'transform,opacity',
  });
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
  });
  return () => {
    media.revert();
    ctx.revert();
    links.forEach((link, index) => link.classList.toggle('is-active', previous[index]));
  };
}
