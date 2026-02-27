'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useEventsAnimations } from '@/lib/animations';

const Events = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEventsAnimations(sectionRef, imageRef, cardRef);

  return (
    <section 
      ref={sectionRef}
      id="events" 
      className="bg-[#111111] py-24 lg:py-32"
    >
      <div className="max-w-300 mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div 
            ref={imageRef}
            className="relative h-100 lg:h-150 rounded-2xl overflow-hidden group order-2 lg:order-1"
          >
            <Image
              src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80"
              alt="Outdoor barbecue party with grilled meats and guests"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/80 via-transparent to-transparent" />
          </div>

          <div ref={cardRef} className="order-1 lg:order-2">
            <div className="relative p-10 lg:p-16 rounded-2xl bg-[#F4F1EC] shadow-2xl group hover:shadow-[0_20px_60px_rgba(198,164,108,0.3)] transition-all duration-500">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#C6A46C]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <h2 className="font-playfair text-[#0F0F0F] text-4xl lg:text-5xl mb-8 leading-tight">
                  Upcoming Events
                </h2>
                
                <div className="space-y-8">
                  <div className="border-l-4 border-[#C6A46C] pl-6 hover:pl-8 transition-all duration-300">
                    <h3 className="font-playfair text-[#0F0F0F] text-2xl lg:text-3xl mb-3">
                      Barbecue Party
                    </h3>
                    
                    <div className="flex items-center gap-4 mb-4">
                      <span className="font-montserrat text-[#C6A46C] text-sm tracking-wider">
                        MARCH 15, 2026
                      </span>
                      <span className="text-[#C6A46C]">•</span>
                      <span className="font-montserrat text-[#C6A46C] text-sm tracking-wider">
                        7:00 PM
                      </span>
                    </div>
                    
                    <p className="font-montserrat text-[#0F0F0F]/80 text-base lg:text-lg leading-relaxed">
                      Join us for an exclusive evening of premium grilled meats, live music, and exceptional wines. Limited seating available.
                    </p>
                  </div>

                  <div className="border-l-4 border-[#C6A46C] pl-6 hover:pl-8 transition-all duration-300">
                    <h3 className="font-playfair text-[#0F0F0F] text-2xl lg:text-3xl mb-3">
                      Wine Tasting Night
                    </h3>
                    
                    <div className="flex items-center gap-4 mb-4">
                      <span className="font-montserrat text-[#C6A46C] text-sm tracking-wider">
                        MARCH 28, 2026
                      </span>
                      <span className="text-[#C6A46C]">•</span>
                      <span className="font-montserrat text-[#C6A46C] text-sm tracking-wider">
                        6:30 PM
                      </span>
                    </div>
                    
                    <p className="font-montserrat text-[#0F0F0F]/80 text-base lg:text-lg leading-relaxed">
                      Experience a curated selection of fine wines paired perfectly with our signature steaks.
                    </p>
                  </div>
                </div>
                
                <Link
                  href="#reservation"
                  className="inline-flex items-center gap-2 font-montserrat text-[#C6A46C] text-sm tracking-wider hover:gap-4 transition-all duration-300 mt-8 group/link"
                >
                  RESERVE YOUR SPOT
                  <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
