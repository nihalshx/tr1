import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { Flip } from 'gsap/Flip';
import Lenis from 'lenis';
import { destinations, posts, quotes, faqs } from './data.js';

gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin, Flip);

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const page = document.body.dataset.page;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const money = (n) => '$' + n.toLocaleString('en-US');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fmtDate = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
const params = new URLSearchParams(location.search);
if (reduce) document.documentElement.classList.add('no-motion');

/* ---------- Templates ---------- */
const destCard = (d) => `
  <a class="dest" href="/destination.html?d=${d.id}" data-id="${d.id}" data-flip-id="${d.id}">
    <img src="/img/${d.img}.webp" alt="${esc(d.name)}, ${esc(d.country)}" loading="lazy" draggable="false" />
    <span class="dest__tag">${esc(d.style)}</span>
    <span class="dest__go" aria-hidden="true"><svg width="18" height="18"><use href="#i-arrow"/></svg></span>
    <span class="dest__body">
      <span class="dest__name"><svg width="20" height="20"><use href="#i-pin"/></svg>${esc(d.name)}</span>
      <span class="dest__meta"><span>${esc(d.country)}</span><span>from ${money(d.price)}</span></span>
      <span class="dest__more"><span><span>${d.nights} nights. ${esc(d.blurb)}</span></span></span>
    </span>
  </a>`;

const postCard = (p) => `
  <a class="post" href="/article.html?p=${p.slug}" data-tag="${esc(p.tag)}" data-reveal>
    <span class="post__img"><img src="/img/${p.img}.webp" alt="" loading="lazy" /></span>
    <span class="post__meta"><b>${esc(p.tag)}</b><span>${fmtDate(p.date)}</span><span>${p.read} min read</span></span>
    <h3>${esc(p.title)}</h3>
    <p>${esc(p.excerpt)}</p>
  </a>`;

/* ---------- Render dynamic content ---------- */
function render() {
  $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
  const active = document.body.dataset.navActive || page;
  $$(`[data-nav="${active}"]`).forEach((a) => { a.classList.add('is-active'); a.setAttribute('aria-current', 'page'); });

  const pick = $('[data-hero-card]');
  if (pick) {
    const d = destinations[0];
    pick.href = `/destination.html?d=${d.id}`;
    pick.hidden = false;
    pick.innerHTML = `<img src="/img/${d.img}.webp" alt="" /><span><small>Most booked this month</small><b>${esc(d.name)}, ${d.nights} nights</b><small>from ${money(d.price)} per person</small></span>`;
  }

  const rail = $('[data-rail]');
  if (rail) rail.innerHTML = destinations.slice(0, 8).map(destCard).join('');

  const places = $('#places');
  if (places) places.innerHTML = destinations.map((d) => `<option value="${esc(d.name)}">${esc(d.country)}</option>`).join('');

  $$('[data-posts]').forEach((el) => {
    const list = el.dataset.posts === 'all' ? posts.slice(1) : posts.slice(0, +el.dataset.posts);
    el.innerHTML = list.map(postCard).join('');
  });

  const feat = $('[data-featured]');
  if (feat) {
    const p = posts[0];
    feat.innerHTML = `
      <a class="feature post" href="/article.html?p=${p.slug}">
        <span class="post__img" data-clip><img src="/img/${p.img}.webp" alt="" /></span>
        <span>
          <span class="post__meta"><b>${esc(p.tag)}</b><span>${fmtDate(p.date)}</span><span>${p.read} min read</span></span>
          <h2 class="h1">${esc(p.title)}</h2>
          <p>${esc(p.excerpt)}</p>
          <span class="btn">Read the article <svg width="18" height="18"><use href="#i-arrow"/></svg></span>
        </span>
      </a>`;
  }

  const voices = $('[data-voices-list]');
  if (voices) {
    voices.innerHTML = quotes.map((q, i) => `
      <figure class="voice${i ? '' : ' is-on'}"><blockquote>${esc(q.text)}</blockquote>
      <footer><b>${esc(q.who)}</b> · ${esc(q.trip)}</footer></figure>`).join('');
    $('[data-voices-dots]').innerHTML = quotes.map((_, i) => `<button type="button" aria-label="Show review ${i + 1}"><i></i></button>`).join('');
  }

  const faq = $('[data-faq]');
  if (faq) {
    faq.innerHTML = faqs.map((f, i) => `
      <div class="faq__item">
        <h3><button type="button" aria-expanded="false" aria-controls="faq-${i}">${esc(f.q)}<svg width="22" height="22"><use href="#i-plus"/></svg></button></h3>
        <div class="faq__panel" id="faq-${i}" role="region"><p>${esc(f.a)}</p></div>
      </div>`).join('');
  }

  const tripSel = $('[data-trip-select]');
  if (tripSel) {
    tripSel.insertAdjacentHTML('beforeend', destinations.map((d) => `<option>${esc(d.name)}</option>`).join(''));
    const want = params.get('trip');
    if (want && destinations.some((d) => d.name === want)) tripSel.value = want;
    if (params.get('offer')) {
      const msg = $('textarea[name="message"]');
      if (msg) msg.value = 'I would like to use the winter offer (30% off).';
    }
  }

  if (page === 'destination') renderDestination();
  if (page === 'article') renderArticle();

  $$('.steps__list li').forEach((li) => li.insertAdjacentHTML('afterbegin', '<i class="steps__line"></i>'));

}

// Fade pictures in as they finish loading instead of popping. Load events do not bubble, so listen in the
// capture phase; that also covers pictures added later by the finder and the detail pages.
const shown = (e) => e.target.tagName === 'IMG' && e.target.classList.add('is-loaded');
document.addEventListener('load', shown, true);
document.addEventListener('error', shown, true);
const markLoaded = () => $$('img').forEach((img) => img.complete && img.classList.add('is-loaded'));

function renderDestination() {
  const root = $('[data-destination]');
  const d = destinations.find((x) => x.id === params.get('d'));
  if (!d) {
    root.innerHTML = `<section class="page-hero wrap"><h1 class="display">We could not find that trip</h1>
      <p class="page-hero__lede">The link may be old. Every current route is on the destinations page.</p>
      <p style="margin-top:28px"><a class="btn" href="/destinations.html">See all destinations</a></p></section>`;
    return;
  }
  document.title = `${d.name}, ${d.country} — Farewind`;
  const others = destinations.filter((x) => x.id !== d.id && (x.region === d.region || x.style === d.style)).slice(0, 6);
  root.innerHTML = `
    <section class="trip-hero">
      <div class="trip-hero__img" data-parallax-wrap><img src="/img/${d.img}.webp" alt="${esc(d.name)}, ${esc(d.country)}" data-parallax /></div>
      <div class="wrap trip-hero__in">
        <a class="link" href="/destinations.html" data-reveal>All destinations</a>
        <p class="trip-hero__place" data-reveal><svg width="20" height="20"><use href="#i-pin"/></svg>${esc(d.country)} · ${esc(d.region)}</p>
        <h1 class="display" data-split>${esc(d.name)}</h1>
        <p class="trip-hero__lede" data-reveal>${esc(d.blurb)}</p>
      </div>
    </section>
    <div class="wrap">
      <dl class="facts" data-reveal>
        <div><dt>Length</dt><dd>${d.nights} nights</dd></div>
        <div><dt>From</dt><dd>${money(d.price)} per person</dd></div>
        <div><dt>Best months</dt><dd>${esc(d.months)}</dd></div>
        <div><dt>Style</dt><dd>${esc(d.style)}</dd></div>
      </dl>
    </div>
    <section class="wrap trip-body">
      <div class="trip-body__about">
        <h2 class="h1" data-split>What the trip looks like</h2>
        <p data-reveal>${esc(d.about)}</p>
        <ul class="ticks">${d.highlights.map((h) => `<li data-reveal><svg width="22" height="22"><use href="#i-check"/></svg><span>${esc(h)}</span></li>`).join('')}</ul>
      </div>
      <div>
        <h2 class="h2" data-split>A sample of the days</h2>
        <ol class="days">${d.days.map((t, i) => `<li data-reveal><b>Day ${i + 1}</b><span>${esc(t)}</span></li>`).join('')}</ol>
        <div class="trip-book" data-reveal>
          <small>${d.nights} nights with flights, stays and transfers</small>
          <p class="price">${money(d.price)}</p>
          <small>per person, based on two travelers</small>
          <a class="btn" href="/contact.html?trip=${encodeURIComponent(d.name)}" data-magnet>Ask for this trip <svg width="18" height="18"><use href="#i-arrow"/></svg></a>
        </div>
      </div>
    </section>
    <section class="popular">
      <div class="wrap"><div class="section-head"><div><h2 class="h1" data-split>More like ${esc(d.name)}</h2></div><a class="link" href="/destinations.html" data-reveal>View all destinations</a></div>
      <div class="rail" data-rail tabindex="0" aria-label="Similar destinations">${others.map(destCard).join('')}</div></div>
    </section>`;
}

function renderArticle() {
  const root = $('[data-article]');
  const p = posts.find((x) => x.slug === params.get('p'));
  if (!p) {
    root.innerHTML = `<section class="page-hero wrap"><h1 class="display">We could not find that article</h1>
      <p class="page-hero__lede">It may have moved. The latest guides are on the blog.</p>
      <p style="margin-top:28px"><a class="btn" href="/blog.html">Go to the blog</a></p></section>`;
    return;
  }
  document.title = `${p.title} — Farewind`;
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3);
  root.innerHTML = `
    <article class="wrap article">
      <a class="link" href="/blog.html" data-reveal>All articles</a>
      <p class="post__meta" style="margin-top:22px" data-reveal><b>${esc(p.tag)}</b><span>${fmtDate(p.date)}</span><span>${p.read} min read</span></p>
      <h1 class="h1" data-split>${esc(p.title)}</h1>
      <p class="article__lede" data-reveal>${esc(p.excerpt)}</p>
      <figure class="article__img" data-clip><img src="/img/${p.img}.webp" alt="" /></figure>
      <div class="article__body">${p.body.map((t) => `<p data-reveal>${esc(t)}</p>`).join('')}</div>
      <div class="article__foot" data-reveal><span class="muted">Written by the Farewind planning team</span><a class="btn" href="/contact.html" data-magnet>Plan a trip like this <svg width="18" height="18"><use href="#i-arrow"/></svg></a></div>
    </article>
    <section class="wrap journal"><div class="section-head"><h2 class="h1" data-split>Keep reading</h2></div><div class="post-grid">${more.map(postCard).join('')}</div></section>`;
}

/* ---------- Smooth scroll ---------- */
let lenis;
function initScroll() {
  if (reduce) return;
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- Header and menu ---------- */
function initHeader() {
  const header = $('[data-header]');
  let last = 0;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-stuck', y > 40);
    document.body.classList.toggle('is-scrolled', y > 40);
    header.classList.toggle('is-hidden', y > 500 && y > last && !document.body.classList.contains('menu-open'));
    last = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const burger = $('[data-burger]');
  const menu = $('[data-menu]');
  const links = $$('.menu__links a span', menu);
  let tl;
  const setOpen = (open) => {
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', open);
    open ? lenis?.stop() : lenis?.start();
    tl?.kill();
    if (open) {
      menu.hidden = false;
      tl = gsap.timeline()
        .fromTo(menu, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: reduce ? 0 : 0.7, ease: 'power4.inOut' })
        .fromTo(links, { yPercent: 110 }, { yPercent: 0, duration: reduce ? 0 : 0.7, stagger: 0.06, ease: 'power4.out' }, '-=0.3')
        .fromTo('.menu__foot', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, '-=0.4');
      $('.menu__links a', menu)?.focus({ preventScroll: true });
    } else {
      tl = gsap.to(menu, { clipPath: 'inset(0 0 100% 0)', duration: reduce ? 0 : 0.55, ease: 'power4.inOut', onComplete: () => (menu.hidden = true) });
    }
  };
  burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setOpen(false); burger.focus(); } });
  matchMedia('(min-width: 901px)').addEventListener('change', (e) => e.matches && document.body.classList.contains('menu-open') && setOpen(false));
}

/* ---------- Page transitions ---------- */
function initTransitions() {
  const curtain = $('.curtain');
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || /^(mailto|tel):/.test(a.getAttribute('href'))) return;
    if (url.pathname === location.pathname && url.search === location.search) return; // same page or hash link
    if (reduce) return;
    e.preventDefault();
    gsap.set(curtain, { display: 'grid', yPercent: 100 });
    gsap.to(curtain, { yPercent: 0, duration: 0.6, ease: 'power4.inOut', onComplete: () => (location.href = url.href) });
  });
  addEventListener('pageshow', (e) => { if (e.persisted) gsap.set(curtain, { display: 'none' }); });

  // Fetch the next page as soon as a link is hovered or touched, so the transition lands on a ready page.
  const warmed = new Set();
  const warm = (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname || warmed.has(url.href)) return;
    warmed.add(url.href);
    const l = document.createElement('link');
    l.rel = 'prefetch'; l.href = url.href;
    document.head.appendChild(l);
  };
  document.addEventListener('pointerover', warm, { passive: true });
  document.addEventListener('touchstart', warm, { passive: true });
}

function liftCurtain() {
  const curtain = $('.curtain');
  if (reduce) { curtain.style.display = 'none'; return Promise.resolve(); }
  return new Promise((done) => {
    gsap.to(curtain, { yPercent: -100, duration: 0.8, ease: 'power4.inOut', delay: 0.1, onStart: () => setTimeout(done, 350), onComplete: () => gsap.set(curtain, { display: 'none' }) });
  });
}

/* ---------- Intro (home, once per visit) ---------- */
function playIntro() {
  const intro = $('[data-intro]');
  const kill = () => { intro?.remove(); document.documentElement.classList.remove('has-intro', 'is-loading'); lenis?.start(); };
  if (!intro) return Promise.resolve(false);
  let seen = false;
  try { seen = sessionStorage.getItem('fw-intro') === '1'; sessionStorage.setItem('fw-intro', '1'); } catch {}
  if (seen || reduce) { intro.remove(); return Promise.resolve(false); }

  document.documentElement.classList.add('has-intro', 'is-loading');
  lenis?.stop();
  scrollTo(0, 0);
  const win = $('[data-intro-window]');
  const count = { v: 0 };
  const vmin = Math.min(innerWidth, innerHeight) / 100;
  const big = Math.max(innerWidth, innerHeight);
  const size = (w, h) => ({ width: w, height: h, marginLeft: -w / 2, marginTop: -h / 2, borderRadius: w / 2 });
  gsap.set('.curtain', { display: 'none' });

  return new Promise((resolve) => {
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .to('.intro__word span', { y: 0, duration: 0.9, stagger: 0.045, ease: 'power4.out' }, 0.15)
      .fromTo('[data-route]', { strokeDashoffset: 700, strokeDasharray: '700 700' }, { strokeDashoffset: 0, duration: 1.9, ease: 'power2.inOut', onComplete() { gsap.set('[data-route]', { strokeDasharray: '2 9' }); } }, 0.2)
      .fromTo('[data-route-plane]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0.2)
      .to('[data-route-plane]', { motionPath: { path: '[data-route]', align: '[data-route]', alignOrigin: [0.5, 0.5], autoRotate: true }, duration: 1.9, ease: 'power2.inOut' }, 0.2)
      .fromTo('[data-route-end]', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.4, ease: 'back.out(3)' }, 1.9)
      .to(count, { v: 100, duration: 1.9, ease: 'power2.inOut', onUpdate: () => ($('[data-intro-count]').textContent = Math.round(count.v)) }, 0.2)
      .to('.intro__stage > *', { autoAlpha: 0, y: -24, duration: 0.45, stagger: 0.05, ease: 'power2.in' }, 2.35)
      // The airplane window: the hero shows through a small porthole, then the porthole grows to fill the screen.
      .set(win, { visibility: 'visible' })
      .set('.intro__stage', { background: 'transparent' })
      .fromTo(win, size(0, 0), { ...size(30 * vmin, 40 * vmin), duration: 0.8, ease: 'power3.out' })
      .add(() => resolve(true), '+=0.45')
      .to(win, { ...size(big * 3, big * 4), duration: 1.3, ease: 'power3.inOut' }, '<')
      .add(kill);
  });
}

/* ---------- Text and element reveals ---------- */
function splitLines(el) {
  return SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'line' });
}

function initReveals(heroDelay) {
  document.documentElement.classList.add('split-ready');
  if (reduce) return;

  $$('[data-split]').forEach((el) => {
    if (el.closest('[data-hero]')) return;
    const s = splitLines(el);
    gsap.from(s.lines, { yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 88%', once: true }, delay: el.closest('.page-hero, .trip-hero, .article') ? heroDelay : 0 });
  });

  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%', once: true,
    onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true, delay: els[0].closest('.page-hero, .trip-hero') ? heroDelay + 0.15 : 0 }),
  });
  gsap.set('[data-reveal]', { autoAlpha: 0 });

  $$('[data-clip]').forEach((el) => {
    const img = $('img', el);
    gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0 round 28px)' }, { clipPath: 'inset(0 0 0% 0 round 28px)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  $$('[data-parallax]').forEach((img) => {
    gsap.fromTo(img, { yPercent: -14 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: img.closest('[data-parallax-wrap]'), start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // Cards rise as a group when their grid scrolls in
  $$('.rail, .dest-grid').forEach((grid) => {
    const cards = $$('.dest', grid);
    if (!cards.length) return;
    gsap.fromTo(cards, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.07, scrollTrigger: { trigger: grid, start: 'top 88%', once: true }, delay: grid.matches('.dest-grid') ? heroDelay + 0.2 : 0 });
  });

  if ($('.steps__list')) {
    gsap.fromTo('.steps__line', { scaleX: 0 }, { scaleX: 1, duration: 1.3, ease: 'power3.inOut', stagger: 0.15, scrollTrigger: { trigger: '.steps__list', start: 'top 88%', once: true } });
  }

  $$('[data-count]').forEach((el) => {
    const end = +el.dataset.count, o = { v: 0 };
    gsap.to(o, { v: end, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => (el.textContent = el.dataset.countFormat ? Math.round(o.v).toLocaleString('en-US') : Math.round(o.v)) });
  });

  const marquee = $('[data-marquee]');
  if (marquee) {
    const tween = gsap.to(marquee, { xPercent: -50, duration: 36, ease: 'none', repeat: -1 });
    ScrollTrigger.create({ trigger: marquee, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? tween.play() : tween.pause()) });
  }

  if (fine) {
    $$('[data-magnet]').forEach((btn) => {
      const x = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3.out' });
      const y = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3.out' });
      btn.addEventListener('pointermove', (e) => { const r = btn.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.25); y((e.clientY - r.top - r.height / 2) * 0.35); });
      btn.addEventListener('pointerleave', () => { x(0); y(0); });
    });
  }
}

/* ---------- Home ---------- */
function heroIn(delay = 0) {
  const title = $('[data-hero-title]');
  if (!title) return;
  if (reduce) { title.style.opacity = 1; return; }
  const s = splitLines(title);
  gsap.set(title, { opacity: 1 });
  gsap.timeline({ delay, defaults: { ease: 'power4.out' } })
    .fromTo('[data-hero-video]', { scale: 1.22 }, { scale: 1.06, duration: 2.4, ease: 'power3.out' }, 0)
    .from(s.lines, { yPercent: 115, duration: 1.15, stagger: 0.12 }, 0.1)
    .from('[data-hero-item]', { autoAlpha: 0, y: 26, duration: 0.9, stagger: 0.1 }, 0.45)
    .from('[data-hero-search]', { autoAlpha: 0, y: 60, duration: 1.1 }, 0.7)
    .from('[data-header]', { autoAlpha: 0, y: -24, duration: 0.8, clearProps: 'transform,opacity,visibility' }, 0.5);

  gsap.to('[data-hero-media] video', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true } });
}

function initHome() {
  // Travelers stepper
  $$('[data-stepper]').forEach((st) => {
    const out = $('output', st), input = $('input', st);
    st.addEventListener('click', (e) => {
      const b = e.target.closest('[data-step]');
      if (!b) return;
      const n = Math.min(12, Math.max(1, +input.value + +b.dataset.step));
      input.value = n;
      out.textContent = `${n} ${n === 1 ? 'adult' : 'adults'}`;
      if (!reduce) gsap.fromTo(out, { y: +b.dataset.step * 8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3 });
    });
  });
  const date = $('.search input[type="date"]');
  if (date) date.min = new Date().toISOString().slice(0, 10);

  // Offer: background drifts and the banner opens as it scrolls in
  const offer = $('[data-offer]');
  if (offer) {
    // Countdown to the end of the offer; the clock stays hidden once the date has passed.
    const clock = $('[data-countdown]', offer);
    const end = new Date(clock.dataset.countdown).getTime();
    const cells = Object.fromEntries($$('[data-cd]', clock).map((el) => [el.dataset.cd, el]));
    const pad = (n) => String(n).padStart(2, '0');
    const tick = () => {
      const left = Math.floor((end - Date.now()) / 1000);
      if (left <= 0) { clock.hidden = true; return false; }
      clock.hidden = false;
      const vals = { d: Math.floor(left / 86400), h: Math.floor(left / 3600) % 24, m: Math.floor(left / 60) % 60, s: left % 60 };
      for (const k in vals) {
        const txt = pad(vals[k]);
        if (cells[k].textContent !== txt) {
          cells[k].textContent = txt;
          if (!reduce && k !== 's') gsap.fromTo(cells[k], { y: -8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.35, ease: 'power2.out' });
        }
      }
      return true;
    };
    if (tick()) { const id = setInterval(() => tick() || clearInterval(id), 1000); }

    if (!reduce) {
      // The sky drifts as the banner scrolls past, and the banner opens up as it arrives.
      gsap.fromTo('[data-offer-bg]', { xPercent: 3.5, scale: 1.1 }, { xPercent: -3.5, scale: 1, ease: 'none', scrollTrigger: { trigger: offer, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
      gsap.fromTo(offer, { clipPath: 'inset(8% 3% 8% 3% round 34px)' }, { clipPath: 'inset(0% 0% 0% 0% round 34px)', ease: 'none', scrollTrigger: { trigger: offer, start: 'top 95%', end: 'top 45%', scrub: 0.6 } });
      // Copy rises in and the number counts up from zero.
      const num = $('[data-offer-num]', offer), o = { v: 0 };
      gsap.timeline({ scrollTrigger: { trigger: offer, start: 'top 72%', once: true } })
        .from('[data-offer-item]', { autoAlpha: 0, y: 36, duration: 0.9, ease: 'power3.out', stagger: 0.1 })
        .to(o, { v: 30, duration: 1.4, ease: 'power2.out', onUpdate: () => (num.textContent = Math.round(o.v)) }, 0.1);
    }
  }

  // Reviews
  const voices = $$('.voice'), dots = $$('[data-voices-dots] button');
  if (voices.length) {
    let i = 0, bar;
    const show = (n) => {
      const prev = voices[i];
      i = (n + voices.length) % voices.length;
      const next = voices[i];
      bar?.kill();
      dots.forEach((d, k) => gsap.set($('i', d), { scaleX: k < i ? 1 : 0 }));
      if (prev !== next) {
        prev.classList.remove('is-on');
        next.classList.add('is-on');
        if (!reduce) gsap.fromTo(next, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' });
      }
      if (reduce) { gsap.set($('i', dots[i]), { scaleX: 1 }); return; }
      bar = gsap.fromTo($('i', dots[i]), { scaleX: 0 }, { scaleX: 1, duration: 7, ease: 'none', onComplete: () => show(i + 1) });
    };
    dots.forEach((d, k) => d.addEventListener('click', () => show(k)));
    ScrollTrigger.create({ trigger: '[data-voices]', start: 'top 80%', once: true, onEnter: () => show(0) });
    const stage = $('.voices__stage');
    stage.addEventListener('pointerenter', () => bar?.pause());
    stage.addEventListener('pointerleave', () => bar?.resume());
  }
}

/* ---------- Card rails: buttons, drag and keyboard ---------- */
function initRails() {
  $$('[data-rail]').forEach((rail) => {
    const scope = rail.closest('section') || document;
    const prev = $('[data-rail-prev]', scope), next = $('[data-rail-next]', scope);
    const step = () => ($('.dest', rail)?.offsetWidth || 260) + 20;
    const go = (dir) => rail.scrollBy({ left: dir * step(), behavior: reduce ? 'auto' : 'smooth' });
    const sync = () => {
      if (!prev) return;
      prev.disabled = rail.scrollLeft < 8;
      next.disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8;
    };
    prev?.addEventListener('click', () => go(-1));
    next?.addEventListener('click', () => go(1));
    rail.addEventListener('scroll', sync, { passive: true });
    rail.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
    sync();

    if (!fine) return;
    let down = false, startX = 0, startLeft = 0, moved = 0, vx = 0, lastX = 0, lastT = 0;
    rail.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      gsap.killTweensOf(rail);
      down = true; moved = 0; vx = 0; startX = lastX = e.clientX; lastT = performance.now(); startLeft = rail.scrollLeft;
    });
    addEventListener('pointermove', (e) => {
      if (!down) return;
      const now = performance.now();
      vx = 0.7 * vx + 0.3 * ((e.clientX - lastX) / Math.max(1, now - lastT));
      lastX = e.clientX; lastT = now;
      moved = e.clientX - startX;
      if (Math.abs(moved) > 6) rail.classList.add('is-dragging');
      rail.scrollLeft = startLeft - moved;
    });
    addEventListener('pointerup', () => {
      if (!down) return;
      down = false;
      if (!rail.classList.contains('is-dragging')) return;
      // Glide on with the release speed, then settle on the nearest card.
      const s = step(), max = rail.scrollWidth - rail.clientWidth;
      const target = Math.min(max, Math.max(0, Math.round((rail.scrollLeft - vx * 380) / s) * s));
      gsap.to(rail, { scrollLeft: target, duration: reduce ? 0 : 0.9, ease: 'power3.out', onComplete: () => rail.classList.remove('is-dragging') });
    });
    rail.addEventListener('click', (e) => { if (Math.abs(moved) > 6) e.preventDefault(); }, true);
  });
}

/* ---------- Destinations finder ---------- */
function initFinder() {
  const root = $('[data-finder]');
  if (!root) return;
  const grid = $('[data-finder-grid]'), q = $('[data-finder-q]'), sort = $('[data-finder-sort]');
  const chipsEl = $('[data-finder-chips]'), count = $('[data-finder-count]'), empty = $('[data-finder-empty]');
  const regions = ['All', ...new Set(destinations.map((d) => d.region))];
  const state = { region: regions.includes(params.get('region')) ? params.get('region') : 'All', q: params.get('q') || '', sort: 'popular' };
  const guests = params.get('guests'), date = params.get('date');

  chipsEl.innerHTML = regions.map((r) => `<button class="chip" type="button" data-region="${esc(r)}" aria-pressed="${r === state.region}">${esc(r)}</button>`).join('');
  q.value = state.q;
  grid.innerHTML = destinations.map(destCard).join('');
  const cards = new Map($$('.dest', grid).map((el) => [el.dataset.id, el]));

  const apply = (animate = true) => {
    const term = state.q.trim().toLowerCase();
    let list = destinations.filter((d) => (state.region === 'All' || d.region === state.region) &&
      (!term || [d.name, d.country, d.region, d.style].some((v) => v.toLowerCase().includes(term))));
    if (state.sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
    if (state.sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
    if (state.sort === 'short') list = [...list].sort((a, b) => a.nights - b.nights);

    const flip = animate && !reduce ? Flip.getState([...cards.values()]) : null;
    const ids = new Set(list.map((d) => d.id));
    cards.forEach((el, id) => { el.style.display = ids.has(id) ? '' : 'none'; });
    list.forEach((d) => grid.appendChild(cards.get(d.id)));
    if (flip) {
      Flip.from(flip, { duration: 0.7, ease: 'power3.inOut', absolute: true, stagger: 0.02,
        onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 0.5 }),
        onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.92, duration: 0.3 }),
        onComplete: () => ScrollTrigger.refresh() });
    }
    empty.hidden = list.length > 0;
    const extra = [guests && `${guests} ${guests === '1' ? 'traveler' : 'travelers'}`, date && `leaving ${fmtDate(date)}`].filter(Boolean).join(', ');
    count.textContent = list.length ? `${list.length} ${list.length === 1 ? 'trip' : 'trips'}${state.region !== 'All' ? ' in ' + state.region : ''}${extra ? ' for ' + extra : ''}` : '';
    $$('.chip', chipsEl).forEach((c) => c.setAttribute('aria-pressed', c.dataset.region === state.region));
    const u = new URL(location.href);
    state.q ? u.searchParams.set('q', state.q) : u.searchParams.delete('q');
    state.region !== 'All' ? u.searchParams.set('region', state.region) : u.searchParams.delete('region');
    history.replaceState(null, '', u);
  };

  chipsEl.addEventListener('click', (e) => { const c = e.target.closest('.chip'); if (c) { state.region = c.dataset.region; apply(); } });
  let t;
  q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { state.q = q.value; apply(); }, 180); });
  sort.addEventListener('change', () => { state.sort = sort.value; apply(); });
  $('[data-finder-reset]').addEventListener('click', () => { state.q = q.value = ''; state.region = 'All'; apply(); q.focus(); });
  apply(false);
}

/* ---------- Blog filter ---------- */
function initBlog() {
  const chipsEl = $('[data-post-chips]');
  if (!chipsEl) return;
  const grid = $('[data-posts="all"]');
  const tags = ['All', ...new Set(posts.slice(1).map((p) => p.tag))];
  chipsEl.innerHTML = tags.map((t, i) => `<button class="chip" type="button" data-tag="${esc(t)}" aria-pressed="${!i}">${esc(t)}</button>`).join('');
  chipsEl.addEventListener('click', (e) => {
    const c = e.target.closest('.chip');
    if (!c) return;
    $$('.chip', chipsEl).forEach((x) => x.setAttribute('aria-pressed', x === c));
    const cards = $$('.post', grid);
    const flip = reduce ? null : Flip.getState(cards);
    cards.forEach((el) => { el.style.display = c.dataset.tag === 'All' || el.dataset.tag === c.dataset.tag ? '' : 'none'; });
    if (flip) Flip.from(flip, { duration: 0.6, ease: 'power3.inOut', absolute: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5 }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, duration: 0.25 }), onComplete: () => ScrollTrigger.refresh() });
  });
}

/* ---------- Forms and FAQ ---------- */
const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

function initForms() {
  $$('[data-newsletter]').forEach((form) => {
    const note = $('.form-note', form), input = $('input', form);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const ok = validEmail(input.value);
      note.classList.toggle('is-error', !ok);
      note.textContent = ok ? 'Subscribed. The first idea lands next month.' : 'Enter an email address like name@example.com.';
      if (ok) form.reset(); else input.focus();
    });
  });

  const form = $('[data-enquiry]');
  if (form) {
    const done = $('[data-enquiry-done]'), note = $('[data-enquiry-note]');
    const date = $('input[type="date"]', form);
    date.min = new Date().toISOString().slice(0, 10);
    const setError = (input, msg) => {
      const field = input.closest('.field');
      field.classList.toggle('is-invalid', !!msg);
      $('em', field)?.remove();
      input.setAttribute('aria-invalid', !!msg);
      if (msg) field.insertAdjacentHTML('beforeend', `<em>${msg}</em>`);
    };
    form.addEventListener('input', (e) => e.target.closest('.is-invalid') && setError(e.target, ''));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.elements.name, email = form.elements.email;
      const errs = [
        [name, name.value.trim() ? '' : 'Add your name so we know who to reply to.'],
        [email, validEmail(email.value) ? '' : 'Enter an email address like name@example.com.'],
      ];
      errs.forEach(([el, msg]) => setError(el, msg));
      const bad = errs.find(([, msg]) => msg);
      if (bad) { note.classList.add('is-error'); note.textContent = 'Fix the highlighted fields to send your enquiry.'; bad[0].focus(); return; }
      note.textContent = '';
      const trip = form.elements.trip.value || 'your trip';
      $('[data-enquiry-summary]').textContent = `Thanks, ${name.value.trim().split(' ')[0]}. A planner will email ${email.value.trim()} about ${trip} within three working days.`;
      form.hidden = true; done.hidden = false; done.focus({ preventScroll: true });
      if (!reduce) gsap.fromTo(done.children, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' });
      ScrollTrigger.refresh();
    });
    $('[data-enquiry-again]').addEventListener('click', () => { form.reset(); done.hidden = true; form.hidden = false; form.elements.name.focus(); ScrollTrigger.refresh(); });
  }

  $$('.faq__item button').forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', open);
      gsap.to(panel, { height: open ? 'auto' : 0, duration: reduce ? 0 : 0.5, ease: 'power3.inOut', onComplete: () => ScrollTrigger.refresh() });
    });
  });
}

/* ---------- Boot ---------- */
async function boot() {
  render();
  initScroll();
  initHeader();
  initTransitions();
  initRails();
  initFinder();
  initBlog();
  initForms();
  if (page === 'home') initHome();
  markLoaded();

  // Wait for fonts so line splitting measures the real typeface (cap the wait so a slow font never blocks the page).
  await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]);

  const introPlayed = await playIntro();
  if (!introPlayed) await liftCurtain();
  if (page === 'home') heroIn(introPlayed ? 0 : 0.05);
  initReveals(0.15);
  addEventListener('load', () => ScrollTrigger.refresh());
}

boot().catch((err) => {
  // If anything fails, never leave the visitor behind a cover.
  console.error(err);
  $$('.curtain, .intro').forEach((el) => el.remove());
  document.documentElement.classList.remove('has-intro', 'is-loading');
  document.documentElement.classList.add('split-ready');
  $$('[data-reveal], img').forEach((el) => (el.style.cssText += 'opacity:1;visibility:visible'));
});
