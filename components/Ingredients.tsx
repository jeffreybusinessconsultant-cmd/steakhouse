'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useIngredientsAnimations } from '@/lib/animations';

const Ingredients = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const steakRef = useRef<HTMLDivElement>(null);
  const ing1Ref = useRef<HTMLDivElement>(null);
  const ing2Ref = useRef<HTMLDivElement>(null);
  const ing3Ref = useRef<HTMLDivElement>(null);
  const ing4Ref = useRef<HTMLDivElement>(null);
  const ing5Ref = useRef<HTMLDivElement>(null);
  const ing6Ref = useRef<HTMLDivElement>(null);
  const ing7Ref = useRef<HTMLDivElement>(null);
  const ing8Ref = useRef<HTMLDivElement>(null);

  const ingredientRefs = [ing1Ref, ing2Ref, ing3Ref, ing4Ref, ing5Ref, ing6Ref, ing7Ref, ing8Ref];

  useIngredientsAnimations(sectionRef, ingredientRefs, steakRef);

  const ingredients = [
    { name: 'Premium Beef', icon: '🥩' },
    { name: 'Fresh Herbs', icon: '🌿' },
    { name: 'Sea Salt', icon: '🧂' },
    { name: 'Black Pepper', icon: '🌶️' },
    { name: 'Garlic', icon: '🧄' },
    { name: 'Olive Oil', icon: '🫒' },
    { name: 'Butter', icon: '🧈' },
    { name: 'Lemon', icon: '🍋' }
  ];

  return (
    <section 
      ref={sectionRef}
      className="bg-[#0F0F0F] py-24 lg:py-32 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(198,164,108,0.05),transparent_50%)]" />
      
      <div className="max-w-300 mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-greatVibes text-[#C6A46C] text-4xl lg:text-5xl mb-4">
            Quality Ingredients
          </h2>
          
          <h3 className="font-playfair text-white text-5xl lg:text-6xl mb-6">
            Discover The Best Ingredients
          </h3>
          
          <p className="font-montserrat text-[#B8B8B8] text-base lg:text-lg max-w-3xl mx-auto leading-relaxed">
            We source only the finest ingredients to ensure every dish exceeds your expectations
          </p>
        </div>

        <div className="relative">
          <div className="flex justify-center mb-16">
            <div ref={steakRef} className="relative w-full max-w-md h-80 rounded-2xl overflow-hidden group">
              <Image
                src="https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=600&q=80"
                alt="Premium raw steak with fresh ingredients"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent" />
              
              <div className="absolute inset-0 backdrop-blur-[2px] bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6 lg:gap-8">
            {ingredients.map((ingredient, index) => (
              <div
                key={ingredient.name}
                ref={ingredientRefs[index]}
                className="text-center group"
              >
                <div className="relative w-full aspect-square backdrop-blur-xl bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center mb-4 hover:border-[#C6A46C]/50 hover:bg-white/8 hover:shadow-[0_0_30px_rgba(198,164,108,0.2)] transition-all duration-500 cursor-pointer">
                  <span className="text-5xl lg:text-6xl group-hover:scale-110 transition-transform duration-300">
                    {ingredient.icon}
                  </span>
                  
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#C6A46C]/0 to-[#C6A46C]/0 group-hover:from-[#C6A46C]/10 group-hover:to-[#C6A46C]/5 transition-all duration-500" />
                </div>
                
                <h4 className="font-montserrat text-white text-sm lg:text-base group-hover:text-[#C6A46C] transition-colors">
                  {ingredient.name}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ingredients;
