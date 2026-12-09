/**
 * motion.js – Bewegungssystem für uniquemindwaves.com
 *
 * 1. Smooth Scroll       – Lenis (nur Maus/Trackpad, Touch bleibt nativ)
 * 2. Seitenübergänge     – View Transitions API, inkl. Bild-Morph zwischen
 *                          Projektkarte und Case-Study (progressive enhancement:
 *                          Browser ohne Unterstützung navigieren ganz normal)
 * 3. Text-Reveals        – Überschriften erscheinen zeilenweise aus einer Maske
 *
 * Alles wird bei „Bewegung reduzieren“ (prefers-reduced-motion) übersprungen.
 * Läuft nach script.js; wartet auf das Event `umw:loaded` des Page Loaders.
 */
(() => {
  'use strict';

  const html = document.documentElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /** Führt `callback` aus, sobald der Page Loader (falls aktiv) fertig ist. */
  const afterLoader = callback => {
    if (html.classList.contains('loader-on')) addEventListener('umw:loaded', callback, { once: true });
    else callback();
  };

  /* ---------- 1. Smooth Scroll ---------- */

  const initSmoothScroll = () => {
    if (typeof window.Lenis !== 'function') return;
    const lenis = new window.Lenis({ lerp: 0.1, autoRaf: true, anchors: { offset: -90 } });

    // Während Loader und offenem Mobile-Menü nicht scrollen.
    const sync = () => {
      const locked = html.classList.contains('loader-on') || document.body.classList.contains('menu-open');
      if (locked) lenis.stop(); else lenis.start();
    };
    new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    addEventListener('umw:loaded', sync, { once: true });
    sync();
  };

  /* ---------- 2. Seitenübergänge ---------- */

  const MEDIA_NAME = 'case-media';
  const CARD_MEDIA = '.case-image, .portfolio-frame, .case-next img';
  const CASE_COVER = '.case-cover img';

  const pathOf = url => new URL(url, location.href).pathname.replace(/index\.html$/, '');

  /** Bild der Karte, die auf `url` verlinkt (Übersicht, Startseite, „Nächstes Projekt“). */
  const cardMediaFor = url => {
    const target = pathOf(url);
    for (const link of document.querySelectorAll('a[href]')) {
      const media = link.querySelector(CARD_MEDIA);
      if (media && pathOf(link.href) === target) return media;
    }
    return null;
  };

  /** Gibt `element` für diesen Übergang den gemeinsamen Namen und räumt danach auf. */
  const nameForTransition = (element, transition) => {
    if (!element) return;
    element.style.viewTransitionName = MEDIA_NAME;
    transition.finished.finally(() => { element.style.viewTransitionName = ''; });
  };

  const initPageTransitions = () => {
    // Alte Seite: das Bild markieren, das gleich zur neuen Seite „fliegt“.
    addEventListener('pageswap', event => {
      if (!event.viewTransition || !event.activation) return;
      const media = cardMediaFor(event.activation.entry.url) ?? document.querySelector(CASE_COVER);
      nameForTransition(media, event.viewTransition);
    });

    // Neue Seite: das passende Gegenstück markieren.
    addEventListener('pagereveal', event => {
      if (!event.viewTransition) return;
      const from = window.navigation?.activation?.from?.url;
      const media = document.querySelector(CASE_COVER) ?? (from && cardMediaFor(from));
      nameForTransition(media, event.viewTransition);
    });
  };

  /* ---------- 3. Text-Reveals ---------- */

  const SPLIT_TARGETS = [
    '.motion-hero-copy h1', '.inner-hero h1', '.case-hero h1', '.case-story .case-display',
    '.section-heading h2', '.split-intro h2', '.portfolio-header h2', '.process-intro h2',
    '.faq-intro h2', '.contact h2', '.cta-band h2', '.statement-copy'
  ].join(',');

  /** Verpackt jedes Wort in eine Maske (`.sw`) mit beweglichem Inhalt (`.sw-i`). */
  const splitWords = node => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        if (child.tagName !== 'BR' && !child.classList.contains('sr-only')) splitWords(child);
        continue;
      }
      if (child.nodeType !== Node.TEXT_NODE || !child.textContent.trim()) continue;
      const fragment = document.createDocumentFragment();
      for (const part of child.textContent.split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) { fragment.append(part); continue; }
        const mask = document.createElement('span');
        const inner = document.createElement('span');
        mask.className = 'sw';
        inner.className = 'sw-i';
        inner.textContent = part;
        mask.append(inner);
        fragment.append(mask);
      }
      child.replaceWith(fragment);
    }
  };

  /** Nummeriert die Zeilen, damit sie nacheinander erscheinen. */
  const indexLines = heading => {
    let lastTop = null;
    let line = -1;
    for (const word of heading.querySelectorAll('.sw')) {
      const top = Math.round(word.getBoundingClientRect().top);
      if (lastTop === null || Math.abs(top - lastTop) > 4) { line += 1; lastTop = top; }
      word.style.setProperty('--line', line);
    }
  };

  const initTextReveals = () => {
    const headings = [...document.querySelectorAll(SPLIT_TARGETS)];
    if (!headings.length) return;

    headings.forEach(heading => { splitWords(heading); heading.classList.add('split'); });

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('split-in');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.2, rootMargin: '0px 0px -5% 0px' });

    document.fonts.ready.then(() => {
      headings.forEach(indexLines);
      afterLoader(() => headings.forEach(heading => observer.observe(heading)));
    });
  };

  initSmoothScroll();
  initPageTransitions();
  initTextReveals();
})();
