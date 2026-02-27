'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useHeroAnimations } from '@/lib/animations';

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const floating1Ref = useRef<HTMLDivElement>(null);
  const floating2Ref = useRef<HTMLDivElement>(null);
  const floating3Ref = useRef<HTMLDivElement>(null);

  useHeroAnimations(
    heroRef,
    bgRef,
    imageRef,
    contentRef,
    [floating1Ref, floating2Ref, floating3Ref]
  );

  return (
    <section ref={heroRef} id="home" className="relative min-h-screen bg-[#0F0F0F] overflow-hidden">
      <div ref={bgRef} className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          <Image
            src="https://images.unsplash.com/photo-1558030006-450675393462?w=1600&q=80"
            alt="Premium grilled steak background"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F0F]/60 via-[#0F0F0F]/80 to-[#0F0F0F]" />
        </div>
      </div>

      <div ref={contentRef} className="relative z-10 max-w-300 mx-auto px-6 lg:px-12 pt-32 lg:pt-40 pb-20 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full">
          <div className="space-y-8">
            <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white leading-[1.1]">
              <span className="hero-title block">A Premium And</span>{' '}
              <span className="hero-title block text-[#C6A46C]">Authentic</span>
              <span className="hero-title block">Steakhouse</span>
            </h1>

            <p className="hero-text font-montserrat text-[#B8B8B8] text-base md:text-lg max-w-xl leading-relaxed">
              Experience the finest cuts of premium beef, expertly prepared and served in an atmosphere of refined elegance.
            </p>

            <div className="hero-button">
              <Link
                href="#reservation"
                className="group relative inline-flex items-center gap-3 px-10 py-4 font-montserrat text-sm tracking-wider text-white border border-white/20 rounded-full backdrop-blur-xl bg-white/5 overflow-hidden transition-all duration-300 hover:border-[#C6A46C] hover:shadow-[0_0_30px_rgba(198,164,108,0.3)]"
              >
                <span className="relative z-10">BOOK A TABLE</span>
                <span className="relative z-10 text-[#C6A46C]">→</span>
                <span className="absolute inset-0 bg-gradient-to-r from-[#C6A46C]/20 to-[#C6A46C]/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </Link>
            </div>
          </div>

          <div ref={imageRef} className="relative h-125 lg:h-175">
            <div className="relative w-full h-full">
              <div className="absolute inset-0 rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1558030006-450675393462?w=800&q=80"
                  alt="Premium grilled steak with herbs and spices"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent" />
              </div>

              <div
                ref={floating1Ref}
                className="floating-ingredient absolute -top-8 -right-8 w-24 h-24 backdrop-blur-xl bg-white/10 rounded-full border border-white/20 flex items-center justify-center shadow-2xl"
              >
                <span className="text-4xl">🧂</span>
              </div>

              <div
                ref={floating2Ref}
                className="floating-ingredient absolute -bottom-6 -left-6 w-28 h-28 backdrop-blur-xl bg-white/10 rounded-full border border-white/20 flex items-center justify-center shadow-2xl"
              >
                <span className="text-5xl">🌿</span>
              </div>

              <div
                ref={floating3Ref}
                className="floating-ingredient absolute top-1/2 right-0 w-40 h-40 bg-[#C6A46C]/20 rounded-full blur-3xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
