import { lenisRef } from '../smoothScrollState';

const lock = { active: false, previousOverflow: '' };
const pageBehind = () => [document.querySelector('main'), document.querySelector('footer')].filter(Boolean);

/** Stops the page behind the mobile menu from scrolling and takes it out of the tab order. */
export const lockPage = () => {
  const root = document.documentElement;
  lock.previousOverflow = root.style.overflow;
  lock.active = true;
  root.style.overflow = 'hidden';
  lenisRef.current?.stop();
  pageBehind().forEach((node) => node.setAttribute('inert', ''));
};

/**
 * Gives scrolling back to the page. Called the moment a menu link is tapped, not after the
 * menu's exit animation: otherwise the hash jump runs while Lenis is stopped and the page
 * stays put (the bug on phones). Safe to call twice.
 */
export const releasePageLock = () => {
  if (!lock.active) return;
  lock.active = false;
  document.documentElement.style.overflow = lock.previousOverflow;
  lenisRef.current?.start();
  pageBehind().forEach((node) => node.removeAttribute('inert'));
};
