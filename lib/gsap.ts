'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isRegistered = false;

export const useGSAP = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && !isRegistered) {
      gsap.registerPlugin(ScrollTrigger);
      isRegistered = true;
    }
  }, []);
};

export { gsap, ScrollTrigger };
