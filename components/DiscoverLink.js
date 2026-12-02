'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const IMG = '/images/hero.jpg';
const SHADE = 'linear-gradient(180deg,rgba(35,30,12,.55),rgba(35,30,12,.15) 35%,rgba(35,30,12,.3))';

// Resolves with the arch of the next page (or null after 8 s, e.g. on a slow connection).
const findArch = (limit = 8000) => new Promise((resolve) => {
  const t0 = performance.now();
  (function tick() {
    const el = document.querySelector('[data-hero-arch]');
    if (el || performance.now() - t0 > limit) return resolve(el);
    requestAnimationFrame(tick);
  })();
});
// One requestAnimationFrame loop drives clip-path and transform together, so they can never drift apart.
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const tween = (ms, fn) => new Promise((done) => {
  let t0;
  const f = (now) => { t0 ??= now; const t = Math.min(1, (now - t0) / ms); fn(ease(t)); t < 1 ? requestAnimationFrame(f) : done(); };
  requestAnimationFrame(f);
});
const frames = (n) => new Promise((r) => { let i = 0; (function f() { ++i >= n ? r() : requestAnimationFrame(f); })(); });

// "Camera pull-back": the full-screen photo shrinks into the arch of the next page.
// Only transform, clip-path and opacity change, so it stays smooth on phones.
export default function DiscoverLink({ href, className, children }) {
  const router = useRouter();
  const busy = useRef(false);
  const preload = useRef(null);

  useEffect(() => {
    router.prefetch(href);
    const img = new Image();
    img.src = IMG;
    img.decode?.().catch(() => {});
    preload.current = img;
    document.fonts?.load('400 100px "Cormorant Garamond"').catch(() => {}); // Story title font, so the layout does not shift later
  }, [router, href]);

  async function onClick(e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    // "Reduce motion" (iOS: Settings > Accessibility > Motion; Android: Remove animations) gets a calm cross-fade
    // instead of the zoom. Open the site with ?motion=full to force the full effect, e.g. for a demo.
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches && new URLSearchParams(location.search).get('motion') !== 'full';
    e.preventDefault();
    if (busy.current) return;
    busy.current = true;

    const html = document.documentElement;
    let ov;
    try {
      const vw = innerWidth, vh = innerHeight;
      const ratio = (preload.current?.naturalWidth / preload.current?.naturalHeight) || 2.458;
      const H0 = Math.max(vh, vw / ratio); // same crop as "background-size: cover"

      ov = document.createElement('div');
      ov.setAttribute('aria-hidden', 'true');
      ov.style.cssText = `position:fixed;inset:0;z-index:1000;overflow:hidden;touch-action:none;will-change:clip-path;clip-path:inset(0px 0px 0px 0px round 0px 0px 0px 0px)`;
      const pic = document.createElement('img');
      pic.src = IMG; pic.alt = ''; pic.decoding = 'sync';
      pic.style.cssText = `position:absolute;left:50%;top:50%;height:${H0}px;width:${H0 * ratio}px;max-width:none;transform-origin:center;will-change:transform;transform:translate(-50%,-50%)`;
      const shade = document.createElement('div');
      shade.style.cssText = `position:absolute;inset:0;background:${SHADE}`;
      ov.append(pic, shade);
      document.body.appendChild(ov);
      html.dataset.enter = '1';
      html.style.overflow = 'hidden'; // no rubber-banding on iOS while it plays

      router.push(href);
      const arch = await findArch();
      if (arch && !reduce) {
        scrollTo(0, 0);
        await Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 500))]);
        await frames(2);
        const r = arch.getBoundingClientRect();
        const rad = Math.min(r.width, r.height * 2) / 2;
        const s = Math.max(r.height / H0, r.width / (H0 * ratio));
        const dx = r.left + r.width / 2 - vw / 2, dy = r.top + r.height / 2 - vh / 2;
        await tween(innerWidth < 960 ? 1300 : 1500, (p) => {
          const rr = rad * p;
          ov.style.clipPath = `inset(${r.top * p}px ${(vw - r.right) * p}px ${(vh - r.bottom) * p}px ${r.left * p}px round ${rr}px ${rr}px 0px 0px)`;
          pic.style.transform = `translate(-50%,-50%) translate(${dx * p}px,${dy * p}px) scale(${1 + (s - 1) * p})`;
          shade.style.opacity = 1 - p;
        });
      } else {
        if (arch) scrollTo(0, 0);
        await tween(arch ? 700 : 400, (p) => { ov.style.opacity = 1 - p; }); // cross-fade
      }
    } catch (err) {
      console.warn('[transition]', err); // never leave the page covered
    } finally {
      ov?.remove();
      html.style.overflow = '';
      busy.current = false;
      setTimeout(() => { delete html.dataset.enter; }, 2400);
    }
  }

  return <Link href={href} className={className} onClick={onClick}>{children}</Link>;
}
