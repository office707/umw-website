const root = document.body.dataset.root || '';
const DESIGNS = [
  { id: 'luxury', label: 'Luxury', name: 'Elegant Luxury' },
  { id: 'neon', label: 'Avantgarde', name: 'Dark Avantgarde' },
  { id: 'motion', label: 'Motion', name: 'Mono Motion' }
];
const storage = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* private mode */ } }
};
const savedTheme = 'motion'; // Design fest auf Mono Motion (Switcher deaktiviert)
document.documentElement.dataset.theme = savedTheme;

const TYPEFORM = 'mailto:office@uniquemindwaves.com?subject=Projektanfrage';
const CALENDLY = 'https://calendar.app.google/f6cTmxssDo4pLL3m8';
const SOCIALS = [
  ['Instagram', 'https://www.instagram.com/uniquemindwaves/', 'ph-instagram-logo'],
  ['Behance', 'https://www.behance.net/sandradjordje14', 'ph-behance-logo'],
  ['LinkedIn', 'https://www.linkedin.com/in/sandra-dordevic-9a8a0717a/', 'ph-linkedin-logo']
];

const homeHero = document.querySelector('.hero');
const home = homeHero ? '' : (root || './');

/* ---------- Header & Footer (one source for every page) ---------- */
const switcherMarkup = () => ''; // Design-Switcher deaktiviert

const headerMount = document.querySelector('[data-site-header]');
if (headerMount) headerMount.outerHTML = `<header class="site-header${homeHero ? '' : ' inner-header'}"><a class="logo" href="${home || '#top'}" aria-label="Unique Mind Waves – Startseite"><span class="logo-mark">UMW<span class="logo-dot">.</span></span><span class="logo-name">unique mind waves</span></a><nav class="desktop-nav" aria-label="Hauptnavigation"><a href="${root}ueber-uns/">Über uns</a><a href="${root}leistungen/">Leistungen &amp; Preise</a><a href="${root}portfolio/">Portfolio</a></nav>${switcherMarkup('ds-header')}<a class="header-cta magnetic" href="${TYPEFORM}">Projekt starten <i class="ph-duotone ph-arrow-up-right"></i></a><button class="menu-button" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Menü öffnen"><i class="ph-duotone ph-list menu-open-icon"></i><i class="ph-duotone ph-x menu-close-icon"></i></button><nav class="mobile-menu" id="mobile-menu" aria-label="Mobile Navigation"><a href="${home || '#top'}">Startseite</a><a href="${root}ueber-uns/">Über uns</a><a href="${root}leistungen/">Leistungen &amp; Preise</a><a href="${root}portfolio/">Portfolio</a><a href="${TYPEFORM}">Projekt starten</a><a href="${CALENDLY}" target="_blank" rel="noopener">Kostenloses Erstgespräch</a>${switcherMarkup('ds-mobile')}</nav></header>`;

const footerMount = document.querySelector('[data-site-footer]');
if (footerMount) footerMount.outerHTML = `<footer class="site-footer section-pad"><a class="logo footer-logo" href="${home || '#top'}"><span class="logo-mark">UMW<span class="logo-dot">.</span></span><span class="logo-name">unique mind waves</span></a><div class="footer-links"><a href="${root}ueber-uns/">Über uns</a><a href="${root}leistungen/">Leistungen</a><a href="${root}portfolio/">Portfolio</a><a href="mailto:office@uniquemindwaves.com">Kontakt</a></div><div class="footer-social">${SOCIALS.map(([label, url, icon]) => `<a href="${url}" target="_blank" rel="noreferrer" aria-label="${label}"><i class="ph-duotone ${icon}"></i></a>`).join('')}</div><div class="footer-meta"><span>© 2026 Unique Mind Waves</span><a href="${root}impressum/">Impressum</a><a href="${root}datenschutz/">Datenschutz</a><a href="mailto:office@uniquemindwaves.com">office@uniquemindwaves.com</a><span>Wien, Österreich</span></div></footer>`;

/* ---------- Home: theme-specific additions ---------- */
if (homeHero) {
  homeHero.insertAdjacentHTML('afterend', `<div class="motion-ticker motion-only" aria-hidden="true"><div>STRATEGIE ✳ IDENTITÄT ✳ DIGITALE ERLEBNISSE ✳ CONTENT-SYSTEME ✳ STRATEGIE ✳ IDENTITÄT ✳ DIGITALE ERLEBNISSE ✳ CONTENT-SYSTEME ✳</div></div>`);
  const statement = document.querySelector('.statement');
  statement?.insertAdjacentHTML('afterbegin', `<div class="motion-manifest-label motion-only">Manifest · 01</div>`);
  statement?.insertAdjacentHTML('afterend', `<section class="motion-proof motion-only section-pad"><article><span>01</span><strong>Strategie zuerst</strong><p>Jede gestalterische Entscheidung hat einen Grund.</p></article><article><span>02</span><strong>Als System gedacht</strong><p>Konsistent über Marke, Web und Content.</p></article><article><span>03</span><strong>Gemacht für Bewegung</strong><p>Gestaltet nach echtem Nutzerverhalten.</p></article></section>`);

  // Elegant Luxury: hand-drawn signature wave instead of the 3D render
  const scene = document.querySelector('.wave-scene');
  if (scene) {
    const lines = Array.from({ length: 9 }, (_, i) => {
      const y = 150 + i * 26, a = 34 + i * 7;
      return `<path pathLength="1" style="--i:${i}" d="M20 ${y} C 130 ${y - a}, 210 ${y - a}, 300 ${y} S 470 ${y + a}, 580 ${y}"/>`;
    }).join('');
    scene.insertAdjacentHTML('afterbegin', `<svg class="signature-wave luxury-only" viewBox="0 0 600 600" fill="none" aria-hidden="true"><circle class="sw-orbit" cx="300" cy="254" r="232"/><g class="sw-lines">${lines}</g><circle class="sw-dot" cx="300" cy="254" r="5"/></svg>`);
  }
}

/* ---------- Case studies: click a swatch to copy its colour ---------- */
document.querySelectorAll('.swatch[data-hex]').forEach(swatch => swatch.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(swatch.dataset.hex); } catch { return; }
  swatch.classList.add('copied');
  setTimeout(() => swatch.classList.remove('copied'), 1600);
}));

const serviceAnchors = ['branding', 'webdesign', 'social-media'];
document.querySelectorAll('.service-detail').forEach((item, index) => { item.id ||= serviceAnchors[index] || ''; });
if (location.hash && document.querySelector(location.hash)) requestAnimationFrame(() => document.querySelector(location.hash).scrollIntoView());

const currentPath = location.pathname.replace(/index\.html$/, '').replace(/\/$/, '');
document.querySelectorAll('.desktop-nav a, .mobile-menu a').forEach(link => {
  const linkPath = new URL(link.href, location.href).pathname.replace(/index\.html$/, '').replace(/\/$/, '');
  if (linkPath && currentPath.startsWith(linkPath) && !link.hash) { link.classList.add('active'); link.setAttribute('aria-current', 'page'); }
});

/* ---------- Motion & interaction ---------- */
const progress = document.createElement('div');
progress.className = 'motion-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.append(progress);

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let ticking = false;
const updateMotion = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.documentElement.style.setProperty('--scroll-progress', max > 0 ? scrollY / max : 0);
  document.documentElement.style.setProperty('--scroll-y', `${scrollY}px`);
  document.documentElement.style.setProperty('--hero-shift', `${scrollY * .07}px`);
  document.documentElement.style.setProperty('--object-shift', `${scrollY * -.035}px`);
  ticking = false;
};
addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(updateMotion); ticking = true; } }, { passive: true });
updateMotion();

addEventListener('pointermove', event => {
  document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`);
  document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`);
}, { passive: true });

document.querySelectorAll('.magnetic, .button, .round-link').forEach(element => {
  element.addEventListener('pointermove', event => {
    if (document.documentElement.dataset.theme !== 'motion' || reducedMotion.matches) return;
    const box = element.getBoundingClientRect();
    element.style.setProperty('--mag-x', `${(event.clientX - box.left - box.width / 2) * .12}px`);
    element.style.setProperty('--mag-y', `${(event.clientY - box.top - box.height / 2) * .12}px`);
  });
  element.addEventListener('pointerleave', () => { element.style.setProperty('--mag-x', '0px'); element.style.setProperty('--mag-y', '0px'); });
});

const menuButton = document.querySelector('.menu-button');
const mobileMenu = document.querySelector('.mobile-menu');
const setMenu = open => { menuButton?.setAttribute('aria-expanded', String(open)); menuButton?.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen'); mobileMenu?.classList.toggle('open', open); document.body.classList.toggle('menu-open', open); };
menuButton?.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
mobileMenu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .1 });
document.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = `${Math.min(i % 4, 3) * 60}ms`; observer.observe(el); });
const wave = document.querySelector('.wave-scene');
window.addEventListener('pointermove', e => { if (!wave || reducedMotion.matches) return; wave.style.setProperty('--tilt-x', `${(e.clientX / innerWidth - .5) * 10}deg`); wave.style.setProperty('--tilt-y', `${(e.clientY / innerHeight - .5) * -8}deg`); }, { passive: true });
document.querySelectorAll('[data-accordion]').forEach(item => item.querySelector('button')?.addEventListener('click', () => item.classList.toggle('open')));

/* ---------- Motion hero: Farben unter dem Cursor zeigen ---------- */
const lensImg = document.querySelector('.brain-wave-color');
if (lensImg && matchMedia('(hover: hover)').matches) {
  addEventListener('pointermove', event => {
    const box = lensImg.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width, y = (event.clientY - box.top) / box.height;
    const inside = x > .08 && x < .92 && y > .08 && y < .92;
    wave.classList.toggle('lens-on', inside);
    if (inside) { wave.style.setProperty('--lens-x', `${x * 100}%`); wave.style.setProperty('--lens-y', `${y * 100}%`); }
  }, { passive: true });
}

/* ---------- Page Loader ---------- */
(() => {
  const html = document.documentElement;
  const loader = document.querySelector('.page-loader');
  if (!loader || !html.classList.contains('loader-on')) { loader?.remove(); return; }
  const count = loader.querySelector('.pl-count');
  const start = performance.now(), MIN = 1300, MAX = 3500;
  let loaded = document.readyState === 'complete', shown = 0, done = false;
  addEventListener('load', () => { loaded = true; }, { once: true });
  const finish = () => {
    if (done) return; done = true;
    try { sessionStorage.setItem('umw-loaded', '1'); } catch { /* private mode */ }
    html.classList.add('loader-done');
    html.classList.remove('loader-on');
    dispatchEvent(new Event('umw:loaded'));
    setTimeout(() => { loader.remove(); html.classList.remove('loader-done'); }, 1100);
  };
  const tick = now => {
    const t = now - start;
    const target = loaded ? 100 : Math.min(90, (t / MIN) * 90);
    shown += (target - shown) * (loaded ? .18 : .08);
    if (loaded && t >= MIN && shown > 99.4) shown = 100;
    count.textContent = String(Math.round(shown)).padStart(2, '0');
    loader.style.setProperty('--pl-p', shown / 100);
    if ((shown >= 100 && t >= MIN) || t > MAX) return setTimeout(finish, 180);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
