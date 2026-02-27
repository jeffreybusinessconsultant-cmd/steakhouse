'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useStoryAnimations } from '@/lib/animations';

const Story = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useStoryAnimations(sectionRef, imageRef, cardRef);

  return (
    <section ref={sectionRef} id="story" className="bg-[#111111] py-24 lg:py-32">
      <div className="max-w-300 mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div
            ref={imageRef}
            className="relative h-100 lg:h-150 rounded-2xl overflow-hidden group"
          >
            <Image
              src="https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80"
              alt="Chef grilling premium steaks over open flame"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/80 via-transparent to-transparent" />
          </div>

          <div
            ref={cardRef}
            className="relative p-10 lg:p-16 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl group hover:bg-white/8 transition-all duration-500"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#C6A46C]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="story-content relative z-10">
              <h2 className="font-greatVibes text-[#C6A46C] text-4xl lg:text-5xl mb-6">
                Discover
              </h2>
              
              <h3 className="font-playfair text-white text-4xl lg:text-5xl mb-8 leading-tight">
                Our Story
              </h3>
              
              <p className="font-montserrat text-[#B8B8B8] text-base lg:text-lg leading-relaxed mb-6">
                For over three decades, we have been dedicated to the art of preparing the perfect steak. Our passion for quality and tradition has made us a destination for those who appreciate the finest dining experience.
              </p>
              
              <p className="font-montserrat text-[#B8B8B8] text-base lg:text-lg leading-relaxed mb-8">
                Every cut is carefully selected from premium sources, aged to perfection, and grilled over an open flame to bring out the natural flavors that make each bite unforgettable.
              </p>
              
              <Link
                href="#menu"
                className="inline-flex items-center gap-2 font-montserrat text-[#C6A46C] text-sm tracking-wider hover:gap-4 transition-all duration-300 group/link"
              >
                EXPLORE OUR MENU
                <span className="group-hover/link:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;
