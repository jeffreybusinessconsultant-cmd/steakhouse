import Story from '@/components/Story';
import Ingredients from '@/components/Ingredients';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0F0F0F]">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] lg:h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80"
            alt="Restaurant interior"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F0F]/60 via-[#0F0F0F]/80 to-[#0F0F0F]" />
        </div>
        
        <div className="relative z-10 text-center px-6">
          <h1 className="font-greatVibes text-[#C6A46C] text-5xl lg:text-7xl mb-4">
            About Us
          </h1>
          <h2 className="font-playfair text-white text-4xl lg:text-6xl mb-6">
            Our Story & Passion
          </h2>
          <p className="font-montserrat text-[#B8B8B8] text-lg lg:text-xl max-w-3xl mx-auto">
            Three decades of culinary excellence and dedication to the perfect steak
          </p>
        </div>
      </section>

      <Story />
      
      {/* Mission Section */}
      <section className="bg-[#111111] py-24 lg:py-32">
        <div className="max-w-300 mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="font-greatVibes text-[#C6A46C] text-4xl lg:text-5xl mb-4">
              Our Mission
            </h2>
            <h3 className="font-playfair text-white text-4xl lg:text-5xl mb-8">
              Excellence in Every Bite
            </h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-[#C6A46C]/50 transition-all duration-500">
              <div className="text-5xl mb-6">🥩</div>
              <h4 className="font-playfair text-white text-2xl mb-4">Quality First</h4>
              <p className="font-montserrat text-[#B8B8B8] leading-relaxed">
                We source only the finest cuts from trusted suppliers, ensuring every steak meets our exacting standards.
              </p>
            </div>
            
            <div className="p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-[#C6A46C]/50 transition-all duration-500">
              <div className="text-5xl mb-6">👨‍🍳</div>
              <h4 className="font-playfair text-white text-2xl mb-4">Expert Craftsmanship</h4>
              <p className="font-montserrat text-[#B8B8B8] leading-relaxed">
                Our master chefs bring decades of experience, perfecting the art of grilling to deliver exceptional flavors.
              </p>
            </div>
            
            <div className="p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-[#C6A46C]/50 transition-all duration-500">
              <div className="text-5xl mb-6">❤️</div>
              <h4 className="font-playfair text-white text-2xl mb-4">Memorable Experiences</h4>
              <p className="font-montserrat text-[#B8B8B8] leading-relaxed">
                We create unforgettable dining moments that bring people together over exceptional food.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Ingredients />
    </main>
  );
}
