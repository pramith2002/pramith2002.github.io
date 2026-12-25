import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Home from './components/Home';
import LaunchFilm from './components/LaunchFilm';
import GameTrailer from './components/GameTrailer';
import IOSTeaser from './components/IOSTeaser';
import Studio from './components/Studio';
import Contact from './components/Contact';
import { LITE } from './lib/device';
import { products } from './data/products';

// Loaded only where they are used, so phones never download the intro animation.
const Preloader = lazy(() => import('./components/Preloader'));
const ProductPage = lazy(() => import('./components/ProductPage'));
const WishlistPage = lazy(() => import('./components/WishlistPage'));

function useSmoothScroll(enabled) {
  useEffect(() => {
    if (!enabled) return;
    let raf, lenis, stopped = false;
    import('lenis').then(({ default: Lenis }) => {
      if (stopped) return;
      lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), anchors: { offset: -20 } });
      window.__lenis = lenis;
      raf = requestAnimationFrame(function loop(time) {
        lenis.raf(time);
        raf = requestAnimationFrame(loop);
      });
    });
    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      lenis?.destroy();
      delete window.__lenis;
    };
  }, [enabled]);
}

export default function App() {
  const filename = window.location.pathname.split('/').pop();
  const product = products.find((item) => filename === `${item.id}.html`);
  const isWishlist = filename === 'wishlist.html';
  const isSubpage = Boolean(product) || isWishlist;
  const reduce = useReducedMotion();
  const [loading, setLoading] = useState(!LITE && !reduce && !isSubpage);
  const [ready, setReady] = useState(Boolean(LITE || reduce || isSubpage));
  const reveal = useCallback(() => setReady(true), []);
  const done = useCallback(() => setLoading(false), []);

  useSmoothScroll(!LITE && !reduce && !loading);

  useEffect(() => {
    if (!loading) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);
    return () => { document.body.style.overflow = previousOverflow; };
  }, [loading]);

  useEffect(() => {
    if (loading || !window.location.hash) return;
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;
    const frame = requestAnimationFrame(() => {
      if (window.__lenis) window.__lenis.scrollTo(target, { immediate: true, offset: -20 });
      else target.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, [loading]);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="grain" aria-hidden="true" />
      <Suspense fallback={<div className="fixed inset-0 z-[70] bg-ink" />}><AnimatePresence>{loading && <Preloader onReveal={reveal} onDone={done} />}</AnimatePresence></Suspense>
      <Nav ready={ready} product={product} />
      <main id="main" tabIndex={-1}>
        {isSubpage ? (
          <Suspense fallback={<div className="min-h-screen" />}>{isWishlist ? <WishlistPage /> : <ProductPage product={product} />}</Suspense>
        ) : (
          <>
            <Hero ready={ready} />
            <Marquee />
            <Home />
            <LaunchFilm />
            <GameTrailer />
            <IOSTeaser />
            <Studio />
          </>
        )}
      </main>
      <Contact />
    </MotionConfig>
  );
}
