'use client';

import { useEffect, RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Hero Section Animations
export const useHeroAnimations = (
  heroRef: RefObject<HTMLElement | null>,
  bgRef: RefObject<HTMLDivElement | null>,
  imageRef: RefObject<HTMLDivElement | null>,
  contentRef: RefObject<HTMLDivElement | null>,
  floatingRefs: RefObject<HTMLDivElement | null>[]
) => {
  useEffect(() => {
    if (!heroRef.current) return;

    const ctx = gsap.context(() => {
      // Parallax background
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          y: 150,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Steak image scale + rotate
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          scale: 1.1,
          rotation: 2,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Content fade out
      if (contentRef.current) {
        gsap.to(contentRef.current, {
          opacity: 0,
          y: -50,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'center top',
            scrub: true,
          },
        });
      }

      // Floating ingredients parallax
      floatingRefs.forEach((ref, index) => {
        if (ref.current) {
          gsap.to(ref.current, {
            y: index % 2 === 0 ? -80 : 80,
            rotation: index % 2 === 0 ? 10 : -10,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });

      // Initial entrance animation
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-title', { opacity: 0, y: 60, duration: 1, stagger: 0.2 })
        .from('.hero-text', { opacity: 0, y: 40, duration: 0.8 }, '-=0.6')
        .from('.hero-button', { opacity: 0, y: 30, duration: 0.8 }, '-=0.4');
      
      if (imageRef.current) {
        tl.from(imageRef.current, { opacity: 0, scale: 0.9, duration: 1.2 }, '-=1');
      }
      
      tl.from('.floating-ingredient', { opacity: 0, scale: 0, duration: 0.6, stagger: 0.15 }, '-=0.8');
    }, heroRef);

    return () => ctx.revert();
  }, [heroRef, bgRef, imageRef, contentRef, floatingRefs]);
};

// Story Section Animations
export const useStoryAnimations = (
  sectionRef: RefObject<HTMLElement | null>,
  imageRef: RefObject<HTMLDivElement | null>,
  cardRef: RefObject<HTMLDivElement | null>
) => {
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Image reveal with clip-path
      if (imageRef.current) {
        gsap.from(imageRef.current, {
          clipPath: 'inset(0 100% 0 0)',
          duration: 1.2,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        });
      }

      // Card slide in from right
      if (cardRef.current) {
        gsap.from(cardRef.current, {
          x: 100,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        });

        // Card content stagger
        gsap.from(cardRef.current.querySelectorAll('.story-content > *'), {
          opacity: 0,
          y: 30,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef, imageRef, cardRef]);
};

// Menu Section Animations (Pinned)
export const useMenuAnimations = (
  sectionRef: RefObject<HTMLElement | null>,
  platesRefs: RefObject<HTMLDivElement | null>[]
) => {
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Title animations
      gsap.from('.menu-title', {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });

      // Plates animate in sequentially with scale + rotate
      platesRefs.forEach((ref, index) => {
        if (ref.current) {
          gsap.from(ref.current, {
            opacity: 0,
            scale: 0.8,
            rotation: index % 2 === 0 ? -5 : 5,
            y: 100,
            duration: 1,
            ease: 'back.out(1.2)',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef, platesRefs]);
};

// Events Section Animations
export const useEventsAnimations = (
  sectionRef: RefObject<HTMLElement | null>,
  imageRef: RefObject<HTMLDivElement | null>,
  cardRef: RefObject<HTMLDivElement | null>
) => {
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Image moves left
      if (imageRef.current) {
        gsap.from(imageRef.current, {
          x: -100,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        });
      }

      // Card moves right
      if (cardRef.current) {
        gsap.from(cardRef.current, {
          x: 100,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef, imageRef, cardRef]);
};

// Ingredients Section Animations
export const useIngredientsAnimations = (
  sectionRef: RefObject<HTMLElement | null>,
  ingredientRefs: RefObject<HTMLDivElement | null>[],
  steakRef: RefObject<HTMLDivElement | null>
) => {
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Steak zoom in
      if (steakRef.current) {
        gsap.from(steakRef.current, {
          scale: 1.3,
          opacity: 0,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        });
      }

      // Ingredients fade in with stagger + parallax
      ingredientRefs.forEach((ref, index) => {
        if (ref.current) {
          gsap.from(ref.current, {
            opacity: 0,
            y: 80,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          });

          // Parallax movement
          gsap.to(ref.current, {
            y: index % 2 === 0 ? -40 : 40,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef, ingredientRefs, steakRef]);
};

// Reservation Section Animations
export const useReservationAnimations = (
  sectionRef: RefObject<HTMLElement | null>,
  bgRef: RefObject<HTMLDivElement | null>,
  cardRef: RefObject<HTMLDivElement | null>
) => {
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Parallax background
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          y: -100,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Card scale in
      if (cardRef.current) {
        gsap.from(cardRef.current, {
          scale: 0.9,
          opacity: 0,
          y: 60,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        });

        // Form elements stagger
        gsap.from(cardRef.current.querySelectorAll('.form-element'), {
          opacity: 0,
          y: 30,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef, bgRef, cardRef]);
};

// Navbar scroll animation
export const useNavbarAnimation = (navRef: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    if (!navRef.current) return;

    ScrollTrigger.create({
      start: 'top -80',
      end: 99999,
      toggleClass: { className: 'scrolled', targets: navRef.current },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [navRef]);
};

// Testimonials Section Animations
export const useTestimonialsAnimations = (
  sectionRef: RefObject<HTMLElement | null>,
  cardRefs: RefObject<HTMLDivElement | null>[]
) => {
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Cards animate in with stagger
      cardRefs.forEach((ref, index) => {
        if (ref.current) {
          gsap.from(ref.current, {
            opacity: 0,
            y: 80,
            scale: 0.9,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef, cardRefs]);
};

// Chef Special Section Animations
export const useChefSpecialAnimations = (
  sectionRef: RefObject<HTMLElement | null>,
  imageRef: RefObject<HTMLDivElement | null>,
  contentRef: RefObject<HTMLDivElement | null>
) => {
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Image slides in from right
      if (imageRef.current) {
        gsap.from(imageRef.current, {
          x: 100,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        });
      }

      // Content slides in from left
      if (contentRef.current) {
        gsap.from(contentRef.current, {
          x: -100,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef, imageRef, contentRef]);
};
