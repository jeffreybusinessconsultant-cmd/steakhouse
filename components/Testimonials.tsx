'use client';

import { useRef } from 'react';
import { useTestimonialsAnimations } from '@/lib/animations';

const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);

  useTestimonialsAnimations(sectionRef, [card1Ref, card2Ref, card3Ref]);

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Food Critic',
      rating: 5,
      text: 'The best steakhouse experience in the city! The ribeye was cooked to absolute perfection, and the ambiance is simply outstanding.',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80',
    },
    {
      name: 'Priya Sharma',
      role: 'Regular Customer',
      rating: 5,
      text: 'Every visit feels special. The attention to detail, from the ingredients to the presentation, makes this place truly exceptional.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80',
    },
    {
      name: 'Arjun Mehta',
      role: 'Business Executive',
      rating: 5,
      text: 'Perfect for business dinners and celebrations. The service is impeccable, and the wine selection complements the menu beautifully.',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=80',
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="bg-[#0F0F0F] py-24 lg:py-32 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,164,108,0.05),transparent_50%)]" />
      
      <div className="max-w-300 mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-greatVibes text-[#C6A46C] text-4xl lg:text-5xl mb-4">
            Testimonials
          </h2>
          
          <h3 className="font-playfair text-white text-5xl lg:text-6xl mb-6">
            What Our Guests Say
          </h3>
          
          <p className="font-montserrat text-[#B8B8B8] text-base lg:text-lg max-w-3xl mx-auto leading-relaxed">
            Hear from our valued guests about their unforgettable dining experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => {
            const refs = [card1Ref, card2Ref, card3Ref];
            return (
              <div
                key={testimonial.name}
                ref={refs[index]}
                className="group relative p-8 lg:p-10 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-[#C6A46C]/50 hover:bg-white/8 hover:shadow-[0_0_40px_rgba(198,164,108,0.2)] transition-all duration-500"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#C6A46C]/0 to-[#C6A46C]/0 group-hover:from-[#C6A46C]/5 group-hover:to-[#C6A46C]/10 transition-all duration-500" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#C6A46C]/30">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div>
                      <h4 className="font-playfair text-white text-xl mb-1">
                        {testimonial.name}
                      </h4>
                      <p className="font-montserrat text-[#C6A46C] text-sm">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-[#C6A46C] text-xl">★</span>
                    ))}
                  </div>

                  <p className="font-montserrat text-[#B8B8B8] text-base leading-relaxed">
                    "{testimonial.text}"
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
