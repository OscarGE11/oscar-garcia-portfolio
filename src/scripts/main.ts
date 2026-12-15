import { initMotion } from './motion';
import { initScene3D } from './scene3d';

function initHeader() {
  const header = document.querySelector('header');
  if (!header) return () => {};

  const toggle = header.querySelector<HTMLButtonElement>('.menu-toggle');
  const nav = header.querySelector('nav');
  const controller = new AbortController();
  const { signal } = controller;

  function setMenu(open: boolean) {
    header?.classList.toggle('open', open);
    toggle?.setAttribute('aria-expanded', String(open));
  }

  toggle?.addEventListener(
    'click',
    () => setMenu(!header.classList.contains('open')),
    { signal },
  );

  nav?.addEventListener('click', () => setMenu(false), { signal });

  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape' && header.classList.contains('open')) {
        setMenu(false);
        toggle?.focus();
      }
    },
    { signal },
  );

  function updateHeader() {
    header?.classList.toggle('scrolled', window.scrollY > 32);
  }

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true, signal });

  return () => controller.abort();
}

const cleanupHeader = initHeader();
const canvas = document.querySelector<HTMLCanvasElement>('#scene-canvas');
const scene = canvas ? initScene3D(canvas) : null;
const cleanupMotion = initMotion(scene);

window.addEventListener('pagehide', () => {
  cleanupMotion();
  scene?.destroy();
  cleanupHeader();
});
