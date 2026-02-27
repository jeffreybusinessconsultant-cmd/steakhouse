'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useChefSpecialAnimations } from '@/lib/animations';

const ChefSpecial = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useChefSpecialAnimations(sectionRef, imageRef, contentRef);

  return (
    <section 
      ref={sectionRef}
      className="bg-[#111111] py-24 lg:py-32 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(198,164,108,0.08),transparent_60%)]" />
      
      <div className="max-w-300 mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div ref={contentRef} className="order-2 lg:order-1">
            <div className="relative p-10 lg:p-16 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl group hover:bg-white/8 hover:border-[#C6A46C]/30 transition-all duration-500">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#C6A46C]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="inline-block px-4 py-2 rounded-full bg-[#C6A46C]/10 border border-[#C6A46C]/30 mb-6">
                  <span className="font-montserrat text-[#C6A46C] text-xs tracking-widest uppercase">
                    This Week's Special
                  </span>
                </div>

                <h2 className="font-playfair text-white text-4xl lg:text-5xl mb-6 leading-tight">
                  Wagyu Beef Tenderloin
                </h2>
                
                <p className="font-montserrat text-[#B8B8B8] text-base lg:text-lg leading-relaxed mb-6">
                  Experience the pinnacle of luxury dining with our Japanese A5 Wagyu tenderloin. Perfectly marbled, incredibly tender, and grilled to your preference.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <span className="text-[#C6A46C] text-xl">✓</span>
                    <span className="font-montserrat text-white text-base">Authentic Japanese A5 Grade</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[#C6A46C] text-xl">✓</span>
                    <span className="font-montserrat text-white text-base">Served with Truffle Mashed Potatoes</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[#C6A46C] text-xl">✓</span>
                    <span className="font-montserrat text-white text-base">Paired with Red Wine Reduction</span>
                  </div>
                </div>

                <div className="flex items-center gap-6 mb-8">
                  <div>
                    <p className="font-montserrat text-[#B8B8B8] text-sm mb-1">Special Price</p>
                    <p className="font-playfair text-[#C6A46C] text-4xl">₹12,999</p>
                  </div>
                  <div className="h-12 w-px bg-white/20"></div>
                  <div>
                    <p className="font-montserrat text-[#B8B8B8] text-sm mb-1">Limited Time</p>
                    <p className="font-montserrat text-white text-lg">This Week Only</p>
                  </div>
                </div>
                
                <Link
                  href="#reservation"
                  className="inline-flex items-center gap-3 px-8 py-4 font-montserrat text-sm tracking-wider text-[#0F0F0F] bg-[#C6A46C] rounded-full hover:bg-[#D4B57C] hover:shadow-[0_0_30px_rgba(198,164,108,0.4)] transition-all duration-300 group/btn"
                >
                  RESERVE NOW
                  <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
          </div>

          <div 
            ref={imageRef}
            className="relative h-100 lg:h-150 rounded-2xl overflow-hidden group order-1 lg:order-2"
          >
            <Image
              src="https://images.unsplash.com/photo-1558030006-450675393462?w=800&q=80"
              alt="Premium Wagyu beef tenderloin with garnish"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/80 via-transparent to-transparent" />
            
            <div className="absolute top-6 right-6 px-4 py-2 rounded-full backdrop-blur-xl bg-[#C6A46C]/90 border border-white/20">
              <span className="font-montserrat text-white text-sm font-semibold">Chef's Choice</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChefSpecial;
