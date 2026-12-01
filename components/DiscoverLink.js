'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const IMG = '/images/hero.jpg';
const SHADE = 'linear-gradient(180deg,rgba(35,30,12,.55),rgba(35,30,12,.15) 35%,rgba(35,30,12,.3))';
const DURATION = 1500;
const EASE = 'cubic-bezier(.65,0,.2,1)';

// Resolves with the arch element of the next page (or null after 2.5 s).
const findArch = () => new Promise((resolve) => {
  const t0 = performance.now();
  (function tick() {
    const el = document.querySelector('[data-hero-arch]');
    if (el || performance.now() - t0 > 2500) return resolve(el);
    requestAnimationFrame(tick);
  })();
});
const frames = (n) => new Promise((r) => { let i = 0; (function f() { ++i >= n ? r() : requestAnimationFrame(f); })(); });

// "Camera pull-back": the full-screen photo shrinks into the arch of the next page.
export default function DiscoverLink({ href, className, children }) {
  const router = useRouter();
  useEffect(() => { router.prefetch(href); }, [router, href]);

  async function onClick(e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();

    const vw = innerWidth, vh = innerHeight;
    const ov = document.createElement('div');
    ov.setAttribute('aria-hidden', 'true');
    ov.style.cssText = `position:fixed;top:0;left:0;width:${vw}px;height:${vh}px;z-index:1000;overflow:hidden;background:url(${IMG}) center/cover no-repeat`;
    const shade = document.createElement('div');
    shade.style.cssText = `position:absolute;inset:0;background:${SHADE}`;
    ov.appendChild(shade);
    document.body.appendChild(ov);
    document.documentElement.dataset.enter = '1';

    router.push(href);
    const arch = await findArch();
    if (arch) {
      scrollTo(0, 0);
      await frames(2);
      const r = arch.getBoundingClientRect();
      const rad = r.width / 2;
      const opts = { duration: DURATION, easing: EASE, fill: 'forwards' };
      shade.animate([{ opacity: 1 }, { opacity: 0 }], opts);
      await ov.animate([
        { top: '0px', left: '0px', width: vw + 'px', height: vh + 'px', borderRadius: '0px' },
        { top: r.top + 'px', left: r.left + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: `${rad}px ${rad}px 0 0` },
      ], opts).finished;
    }
    ov.remove();
    setTimeout(() => { delete document.documentElement.dataset.enter; }, 2400);
  }

  return <Link href={href} className={className} onClick={onClick}>{children}</Link>;
}
