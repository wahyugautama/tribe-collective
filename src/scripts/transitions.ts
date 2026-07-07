import barba from '@barba/core';
import { gsap } from 'gsap';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const getContainer = (scope: ParentNode = document) =>
  scope.querySelector<HTMLElement>('[data-barba="container"]');

const normalizePath = (pathname: string) => pathname.replace(/\/$/, '') || '/';

const shouldPreventBarba = ({ el, href }: { el?: HTMLElement; href?: string }) => {
  const anchor = el?.closest?.('a') as HTMLAnchorElement | null;
  if (!anchor) return true;

  const rawHref = href || anchor.getAttribute('href') || '';
  if (!rawHref || rawHref.startsWith('#')) return true;
  if (anchor.target === '_blank' || anchor.hasAttribute('download')) return true;
  if (anchor.hasAttribute('data-barba-prevent')) return true;
  if (/^(mailto:|tel:|sms:|javascript:)/i.test(rawHref)) return true;

  const url = new URL(rawHref, window.location.href);
  if (url.origin !== window.location.origin) return true;
  if (url.hash && normalizePath(url.pathname) === normalizePath(window.location.pathname)) return true;
  if (/^\/(?:admin|editor|cms|studio)(?:\/|$)/.test(url.pathname)) return true;

  return false;
};

const updateActiveNav = (path = window.location.pathname) => {
  const currentPath = normalizePath(path);

  document.querySelectorAll<HTMLAnchorElement>('.menu-overlay-link').forEach((link) => {
    const linkPath = normalizePath(new URL(link.href, window.location.href).pathname);
    const isActive = linkPath === currentPath;

    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
};

const syncHead = (html?: string) => {
  if (!html) return;

  const nextDocument = new DOMParser().parseFromString(html, 'text/html');
  const nextTitle = nextDocument.querySelector('title')?.textContent;
  const nextDescription = nextDocument.querySelector<HTMLMetaElement>('meta[name="description"]');
  const currentDescription = document.querySelector<HTMLMetaElement>('meta[name="description"]');

  if (nextTitle) document.title = nextTitle;
  if (nextDescription && currentDescription) {
    currentDescription.setAttribute('content', nextDescription.content);
  }
};

const cleanupPage = (container?: HTMLElement | null) => {
  if (container) {
    gsap.killTweensOf([container, ...container.querySelectorAll('*')]);
  }
};

const closeMenu = () => {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const label = document.querySelector<HTMLElement>('[data-menu-toggle-label]');
  const overlay = document.querySelector<HTMLElement>('[data-menu-overlay]');

  overlay?.classList.remove('is-open');
  document.body.classList.remove('menu-open');
  header?.classList.remove('menu-is-open');
  toggle?.setAttribute('aria-expanded', 'false');
  overlay?.setAttribute('aria-hidden', 'true');
  if (overlay) overlay.inert = true;
  if (label) label.textContent = 'Menu';
};

const initTransitions = () => {
  if (!getContainer()) return;

  barba.init({
    preventRunning: true,
    prevent: shouldPreventBarba,
    transitions: [
      {
        name: 'cielrose-transition',
        sync: true,
        before({ current }) {
          document.body.classList.add('is-transitioning');
          closeMenu();
          cleanupPage(current.container as HTMLElement);
        },
        async leave({ current }) {
          if (reducedMotion.matches) return Promise.resolve();

          gsap.set(current.container, {
            zIndex: 1,
            transformOrigin: '50% 18%',
            willChange: 'opacity, transform',
          });

          await gsap.to(current.container, {
            yPercent: -4,
            scale: 0.94,
            autoAlpha: 0.42,
            duration: 1,
            ease: 'power3.inOut',
          });
        },
        beforeEnter({ next }) {
          window.scrollTo(0, 0);
          syncHead(next.html);
          updateActiveNav(next.url.path);

          if (reducedMotion.matches) return;

          gsap.set(next.container, {
            position: 'fixed',
            inset: 0,
            minHeight: '100vh',
            height: '100vh',
            overflowY: 'auto',
            zIndex: 2,
            autoAlpha: 1,
            yPercent: 0,
            scale: 1.08,
            clipPath: 'inset(100% 0% 0% 0%)',
            pointerEvents: 'none',
            transformOrigin: '50% 18%',
            willChange: 'clip-path, transform',
          });
        },
        async enter({ next }) {
          if (!reducedMotion.matches) {
            await gsap.to(next.container, {
              scale: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.05,
              ease: 'power3.inOut',
            });
          }

          gsap.set(next.container, {
            clearProps: 'position,inset,minHeight,height,overflowY,zIndex,autoAlpha,yPercent,scale,clipPath,pointerEvents,transformOrigin,willChange',
          });
        },
        after({ current }) {
          document.body.classList.remove('is-transitioning');
          gsap.set(current.container, {
            clearProps: 'zIndex,transformOrigin,willChange,opacity,visibility,transform',
          });
        },
      },
    ],
  });

  window.addEventListener('pageshow', () => {
    updateActiveNav();
  });
};

initTransitions();
