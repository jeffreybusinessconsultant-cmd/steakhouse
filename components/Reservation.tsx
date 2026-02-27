'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useReservationAnimations } from '@/lib/animations';

const Reservation = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useReservationAnimations(sectionRef, bgRef, cardRef);

  return (
    <section 
      ref={sectionRef}
      id="reservation" 
      className="relative bg-[#0F0F0F] py-32 lg:py-40 overflow-hidden"
    >
      <div ref={bgRef} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80"
          alt="Elegant restaurant interior"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/90 to-[#0F0F0F]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(15,15,15,0.8)_100%)]" />
      </div>

      <div className="relative max-w-300 mx-auto px-6 lg:px-12 text-center">
        <div className="max-w-3xl mx-auto">
          <div 
            ref={cardRef}
            className="relative p-12 lg:p-16 rounded-3xl backdrop-blur-2xl bg-white/5 border border-white/10 shadow-2xl group hover:bg-white/8 hover:border-[#C6A46C]/30 hover:shadow-[0_0_60px_rgba(198,164,108,0.3)] transition-all duration-700"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#C6A46C]/10 via-transparent to-[#C6A46C]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="relative z-10">
              <h2 className="form-element font-greatVibes text-[#C6A46C] text-4xl lg:text-5xl mb-6">
                Reservation
              </h2>
              
              <h3 className="form-element font-playfair text-white text-5xl lg:text-7xl mb-8 leading-tight">
                Book Your Table
              </h3>
              
              <p className="form-element font-montserrat text-[#B8B8B8] text-base lg:text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
                Reserve your table for an unforgettable dining experience. Our team is ready to serve you the finest steaks in an elegant atmosphere.
              </p>
              
              <Link
                href="#booking"
                className="form-element group/btn relative inline-flex items-center gap-3 px-12 py-5 font-montserrat text-sm tracking-wider text-white border-2 border-[#C6A46C] rounded-full overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(198,164,108,0.5)]"
              >
                <span className="relative z-10">ONLINE BOOKING</span>
                <span className="relative z-10">→</span>
                <span className="absolute inset-0 bg-[#C6A46C] transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-500 origin-left" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
