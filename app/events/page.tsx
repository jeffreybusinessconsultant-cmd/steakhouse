import Events from '@/components/Events';
import Image from 'next/image';
import Link from 'next/link';

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-[#0F0F0F]">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] lg:h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1600&q=80"
            alt="Event celebration"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F0F]/60 via-[#0F0F0F]/80 to-[#0F0F0F]" />
        </div>
        
        <div className="relative z-10 text-center px-6">
          <h1 className="font-greatVibes text-[#C6A46C] text-5xl lg:text-7xl mb-4">
            Events
          </h1>
          <h2 className="font-playfair text-white text-4xl lg:text-6xl mb-6">
            Celebrate With Us
          </h2>
          <p className="font-montserrat text-[#B8B8B8] text-lg lg:text-xl max-w-3xl mx-auto">
            Join us for exclusive dining experiences and special occasions
          </p>
        </div>
      </section>

      <Events />
      
      {/* Private Events Section */}
      <section className="bg-[#0F0F0F] py-24 lg:py-32">
        <div className="max-w-300 mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="font-greatVibes text-[#C6A46C] text-4xl lg:text-5xl mb-4">
              Private Events
            </h2>
            <h3 className="font-playfair text-white text-4xl lg:text-5xl mb-8">
              Host Your Special Occasion
            </h3>
            <p className="font-montserrat text-[#B8B8B8] text-base lg:text-lg max-w-3xl mx-auto leading-relaxed">
              Our elegant private dining spaces are perfect for celebrations, corporate events, and intimate gatherings
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="relative h-80 rounded-2xl overflow-hidden group">
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                alt="Private dining room"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/90 via-[#0F0F0F]/50 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <h4 className="font-playfair text-white text-3xl mb-2">Corporate Events</h4>
                <p className="font-montserrat text-[#B8B8B8]">Capacity: 50-100 guests</p>
              </div>
            </div>
            
            <div className="relative h-80 rounded-2xl overflow-hidden group">
              <Image
                src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80"
                alt="Wedding celebration"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/90 via-[#0F0F0F]/50 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <h4 className="font-playfair text-white text-3xl mb-2">Celebrations</h4>
                <p className="font-montserrat text-[#B8B8B8]">Weddings, Anniversaries & More</p>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-10 py-4 font-montserrat text-sm tracking-wider text-[#0F0F0F] bg-[#C6A46C] rounded-full hover:bg-[#D4B57C] hover:shadow-[0_0_30px_rgba(198,164,108,0.4)] transition-all duration-300"
            >
              INQUIRE ABOUT PRIVATE EVENTS
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
