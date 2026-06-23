// @ts-expect-error Barba 2.10.3 publishes an invalid declaration path.
import barba from '@barba/core';
import type { ITransitionData } from '@barba/core/dist/src/defs/transition';
import type { IPreventCheckData } from '@barba/core/dist/src/defs/prevent';

declare global {
  interface Window {
    __tribeBarbaInitialized?: boolean;
  }
}

const pageReadyEvent = 'tribe:page-ready';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const shouldPrevent = ({ el, href }: IPreventCheckData) => {
  if (
    el.closest('[data-no-barba]') ||
    el.hasAttribute('download') ||
    el.target === '_blank' ||
    href.startsWith('#') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:')
  ) {
    return true;
  }

  const url = new URL(href, window.location.href);
  return url.origin !== window.location.origin || Boolean(url.hash);
};

const animate = async (
  element: HTMLElement,
  keyframes: Keyframe[],
  duration: number,
) => {
  if (reducedMotion.matches) return;

  const animation = element.animate(keyframes, {
    duration,
    easing: 'ease',
    fill: 'both',
  });

  await animation.finished;
  animation.cancel();
};

const syncDocumentHead = (html: string) => {
  const nextDocument = new DOMParser().parseFromString(html, 'text/html');
  const nextDescription = nextDocument.querySelector<HTMLMetaElement>('meta[name="description"]');
  const currentDescription = document.querySelector<HTMLMetaElement>('meta[name="description"]');

  document.title = nextDocument.title;
  if (nextDescription && currentDescription) {
    currentDescription.content = nextDescription.content;
  }
};

if (!window.__tribeBarbaInitialized) {
  window.__tribeBarbaInitialized = true;

  barba.init({
    preventRunning: true,
    prevent: shouldPrevent,
    transitions: [
      {
        name: 'page-fade',
        async leave({ current }: ITransitionData) {
          await animate(current.container, [{ opacity: 1 }, { opacity: 0 }], 180);
        },
        async enter({ next }: ITransitionData) {
          syncDocumentHead(next.html);
          window.scrollTo(0, 0);
          await animate(
            next.container,
            [
              { opacity: 0, transform: 'translateY(8px)' },
              { opacity: 1, transform: 'translateY(0)' },
            ],
            240,
          );
        },
        afterEnter() {
          document.dispatchEvent(new CustomEvent(pageReadyEvent));
        },
      },
    ],
  });
}
