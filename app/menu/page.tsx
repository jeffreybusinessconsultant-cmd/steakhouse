import Menu from '@/components/Menu';
import ChefSpecial from '@/components/ChefSpecial';
import Image from 'next/image';

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-[#0F0F0F]">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] lg:h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80"
            alt="Delicious food spread"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F0F]/60 via-[#0F0F0F]/80 to-[#0F0F0F]" />
        </div>
        
        <div className="relative z-10 text-center px-6">
          <h1 className="font-greatVibes text-[#C6A46C] text-5xl lg:text-7xl mb-4">
            Our Menu
          </h1>
          <h2 className="font-playfair text-white text-4xl lg:text-6xl mb-6">
            Culinary Excellence
          </h2>
          <p className="font-montserrat text-[#B8B8B8] text-lg lg:text-xl max-w-3xl mx-auto">
            Explore our carefully curated selection of premium steaks and signature dishes
          </p>
        </div>
      </section>

      <Menu />
      <ChefSpecial />
      
      {/* Wine Pairing Section */}
      <section className="bg-[#0F0F0F] py-24 lg:py-32">
        <div className="max-w-300 mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="font-greatVibes text-[#C6A46C] text-4xl lg:text-5xl mb-4">
              Wine Selection
            </h2>
            <h3 className="font-playfair text-white text-4xl lg:text-5xl mb-8">
              Perfect Pairings
            </h3>
            <p className="font-montserrat text-[#B8B8B8] text-base lg:text-lg max-w-3xl mx-auto leading-relaxed">
              Complement your meal with our extensive wine collection
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Cabernet Sauvignon', price: '₹3,500', type: 'Red Wine' },
              { name: 'Malbec Reserve', price: '₹4,200', type: 'Red Wine' },
              { name: 'Chardonnay', price: '₹2,800', type: 'White Wine' },
              { name: 'Pinot Noir', price: '₹3,800', type: 'Red Wine' }
            ].map((wine) => (
              <div
                key={wine.name}
                className="p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-[#C6A46C]/50 hover:shadow-[0_0_30px_rgba(198,164,108,0.2)] transition-all duration-500"
              >
                <div className="text-4xl mb-4">🍷</div>
                <p className="font-montserrat text-[#C6A46C] text-xs tracking-widest uppercase mb-2">
                  {wine.type}
                </p>
                <h4 className="font-playfair text-white text-xl mb-3">
                  {wine.name}
                </h4>
                <p className="font-montserrat text-[#C6A46C] text-lg font-semibold">
                  {wine.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
