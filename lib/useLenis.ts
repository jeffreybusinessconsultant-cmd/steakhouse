'use client';

import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const useLenis = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.5,  // Much faster - reduced from 0.8
      easing: (t) => t,  // Linear easing for instant response
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 2,  // Increased from 1.5 for even faster scrolling
      touchMultiplier: 2.5,  // Increased for faster touch scrolling
      infinite: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(() => {});
    };
  }, []);
};
