'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// NATIVE BROWSER SCROLLING - Fastest option
// This disables Lenis and uses native browser scroll
export const useLenis = () => {
  useEffect(() => {
    // Just update ScrollTrigger on native scroll
    const handleScroll = () => {
      ScrollTrigger.update();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
};
