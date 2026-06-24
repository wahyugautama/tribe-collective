import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!reducedMotion.matches) {
  const heroContent = gsap.utils.toArray<HTMLElement>(
    '.hero-grid > *, .page-hero-grid > *',
  );
  const heroArt = document.querySelector<HTMLElement>('.hero-art');

  gsap.from(heroContent, {
    autoAlpha: 0,
    y: 36,
    duration: 0.9,
    ease: 'power3.out',
    stagger: 0.12,
    clearProps: 'opacity,visibility,transform',
  });

  if (heroArt) {
    gsap.from(heroArt, {
      autoAlpha: 0,
      y: 64,
      scale: 0.97,
      duration: 1.1,
      delay: 0.18,
      ease: 'power3.out',
      clearProps: 'opacity,visibility,transform',
    });

    gsap.to(heroArt, {
      yPercent: 7,
      ease: 'none',
      scrollTrigger: {
        trigger: heroArt,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.8,
      },
    });
  }

  const revealTargets = gsap.utils.toArray<HTMLElement>([
    '.filter-bar > *',
    '.section-header > *',
    '.intro-grid > *',
    '.grid > *',
    '.tag-row > *',
    '.info-list > *',
    '.schedule-item',
    '.map-placeholder',
    '.logo-grid > *',
    '.cta-grid > *',
    '.newsletter-grid > *',
    '.partner-row > *',
    '.faq details',
    '.footer-top > *',
    '.footer-bottom > *',
  ]);

  gsap.set(revealTargets, { autoAlpha: 0, y: 42 });

  ScrollTrigger.batch(revealTargets, {
    start: 'top 88%',
    once: true,
    onEnter: (elements) => {
      gsap.to(elements, {
        autoAlpha: 1,
        y: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.08,
        overwrite: true,
        clearProps: 'opacity,visibility,transform',
      });
    },
  });

  const mediaElements = gsap.utils.toArray<HTMLElement>('.media');

  mediaElements.forEach((media) => {
    gsap.fromTo(
      media,
      { backgroundPosition: '50% 35%' },
      {
        backgroundPosition: '50% 65%',
        ease: 'none',
        scrollTrigger: {
          trigger: media,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      },
    );
  });

  ScrollTrigger.refresh();
}
