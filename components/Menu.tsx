'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useMenuAnimations } from '@/lib/animations';

const Menu = () => {
  const [showFullMenu, setShowFullMenu] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const plate1Ref = useRef<HTMLDivElement>(null);
  const plate2Ref = useRef<HTMLDivElement>(null);
  const plate3Ref = useRef<HTMLDivElement>(null);
  const plate4Ref = useRef<HTMLDivElement>(null);
  const plate5Ref = useRef<HTMLDivElement>(null);
  const plate6Ref = useRef<HTMLDivElement>(null);
  const plate7Ref = useRef<HTMLDivElement>(null);
  const plate8Ref = useRef<HTMLDivElement>(null);

  useMenuAnimations(sectionRef, [plate1Ref, plate2Ref, plate3Ref, plate4Ref, plate5Ref, plate6Ref, plate7Ref, plate8Ref]);

  const menuItems = [
    {
      title: 'Appetizer',
      description: 'Beef Carpaccio with Arugula',
      price: '₹1,999',
      image: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=400&q=80',
    },
    {
      title: 'Main Course',
      description: 'Prime Ribeye Steak 16oz',
      price: '₹5,699',
      image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&q=80',
    },
    {
      title: 'Side Dish',
      description: 'Truffle Mac & Cheese',
      price: '₹1,499',
      image: 'https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=400&q=80',
    },
    {
      title: 'Dessert',
      description: 'Chocolate Lava Cake',
      price: '₹1,299',
      image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&q=80',
    },
    {
      title: 'Appetizer',
      description: 'Grilled Prawns with Garlic Butter',
      price: '₹2,299',
      image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400&q=80',
    },
    {
      title: 'Main Course',
      description: 'Lamb Chops with Rosemary',
      price: '₹4,999',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80',
    },
    {
      title: 'Appetizer',
      description: 'Caesar Salad with Parmesan',
      price: '₹899',
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&q=80',
    },
    {
      title: 'Main Course',
      description: 'Grilled Salmon with Lemon',
      price: '₹3,499',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80',
    }
  ];

  const plateRefs = [plate1Ref, plate2Ref, plate3Ref, plate4Ref, plate5Ref, plate6Ref, plate7Ref, plate8Ref];

  return (
    <section ref={sectionRef} id="menu" className="bg-[#0F0F0F] py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(198,164,108,0.05),transparent_50%)]" />
      
      <div className="max-w-300 mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center mb-20">
          <h2 className="menu-title font-greatVibes text-[#C6A46C] text-4xl lg:text-5xl mb-4">
            Discover Our Menu
          </h2>
          
          <h3 className="menu-title font-playfair text-white text-5xl lg:text-6xl">
            Signature Dishes
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              ref={plateRefs[index]}
              className="group relative rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 overflow-hidden cursor-pointer hover:border-[#C6A46C]/50 hover:shadow-[0_0_40px_rgba(198,164,108,0.2)] transition-all duration-500"
            >
              <div className="relative w-full h-56 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.description}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  priority={index < 2}
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/50 to-transparent" />
              </div>
              
              <div className="p-8">
                <h4 className="font-montserrat text-[#C6A46C] text-xs tracking-widest uppercase mb-3">
                  {item.title}
                </h4>
                
                <h5 className="font-playfair text-white text-2xl mb-4 leading-tight group-hover:text-[#C6A46C] transition-colors">
                  {item.description}
                </h5>
                
                <p className="font-montserrat text-[#C6A46C] text-xl font-semibold">
                  {item.price}
                </p>
              </div>

              <div className="absolute inset-0 bg-gradient-to-br from-[#C6A46C]/0 to-[#C6A46C]/0 group-hover:from-[#C6A46C]/5 group-hover:to-[#C6A46C]/10 transition-all duration-500 pointer-events-none" />
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button
            onClick={() => setShowFullMenu(!showFullMenu)}
            className="group relative inline-flex items-center gap-3 px-10 py-4 font-montserrat text-sm tracking-wider text-white border border-white/20 rounded-full backdrop-blur-xl bg-white/5 overflow-hidden transition-all duration-300 hover:border-[#C6A46C] hover:shadow-[0_0_30px_rgba(198,164,108,0.3)]"
          >
            <span className="relative z-10">{showFullMenu ? 'HIDE FULL MENU' : 'VIEW FULL MENU'}</span>
            <span className="relative z-10 text-[#C6A46C]">{showFullMenu ? '↑' : '→'}</span>
            <span className="absolute inset-0 bg-gradient-to-r from-[#C6A46C]/20 to-[#C6A46C]/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
          </button>
        </div>

        {/* Full Menu Details */}
        {showFullMenu && (
          <div className="mt-20 animate-fadeIn">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
              {/* Appetizers */}
              <div className="p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10">
                <h3 className="font-playfair text-[#C6A46C] text-3xl mb-6">Appetizers</h3>
                <div className="space-y-4">
                  {[
                    { name: 'Beef Carpaccio with Arugula', price: '₹1,999', desc: 'Thinly sliced beef with fresh arugula and parmesan' },
                    { name: 'Grilled Prawns with Garlic Butter', price: '₹2,299', desc: 'Jumbo prawns in herb garlic butter sauce' },
                    { name: 'Caesar Salad', price: '₹899', desc: 'Classic Caesar with parmesan and croutons' },
                    { name: 'Soup of the Day', price: '₹699', desc: 'Chef\'s special daily creation' },
                  ].map((item) => (
                    <div key={item.name} className="border-b border-white/10 pb-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-montserrat text-white text-base">{item.name}</h4>
                        <span className="font-montserrat text-[#C6A46C] text-base font-semibold">{item.price}</span>
                      </div>
                      <p className="font-montserrat text-[#B8B8B8] text-sm">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Main Courses */}
              <div className="p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10">
                <h3 className="font-playfair text-[#C6A46C] text-3xl mb-6">Main Courses</h3>
                <div className="space-y-4">
                  {[
                    { name: 'Prime Ribeye Steak 16oz', price: '₹5,699', desc: 'Premium aged beef, grilled to perfection' },
                    { name: 'Lamb Chops with Rosemary', price: '₹4,999', desc: 'Tender lamb chops with herb crust' },
                    { name: 'Grilled Salmon with Lemon', price: '₹3,499', desc: 'Fresh Atlantic salmon with citrus glaze' },
                    { name: 'Filet Mignon 8oz', price: '₹6,299', desc: 'The most tender cut, butter soft' },
                  ].map((item) => (
                    <div key={item.name} className="border-b border-white/10 pb-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-montserrat text-white text-base">{item.name}</h4>
                        <span className="font-montserrat text-[#C6A46C] text-base font-semibold">{item.price}</span>
                      </div>
                      <p className="font-montserrat text-[#B8B8B8] text-sm">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sides & Desserts */}
              <div className="space-y-8">
                <div className="p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10">
                  <h3 className="font-playfair text-[#C6A46C] text-3xl mb-6">Sides</h3>
                  <div className="space-y-4">
                    {[
                      { name: 'Truffle Mac & Cheese', price: '₹1,499' },
                      { name: 'Grilled Vegetables', price: '₹899' },
                      { name: 'Garlic Mashed Potatoes', price: '₹799' },
                      { name: 'Sautéed Mushrooms', price: '₹999' },
                    ].map((item) => (
                      <div key={item.name} className="flex justify-between items-center border-b border-white/10 pb-3">
                        <h4 className="font-montserrat text-white text-sm">{item.name}</h4>
                        <span className="font-montserrat text-[#C6A46C] text-sm font-semibold">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10">
                  <h3 className="font-playfair text-[#C6A46C] text-3xl mb-6">Desserts</h3>
                  <div className="space-y-4">
                    {[
                      { name: 'Chocolate Lava Cake', price: '₹1,299' },
                      { name: 'Tiramisu Classic', price: '₹999' },
                      { name: 'Crème Brûlée', price: '₹1,199' },
                      { name: 'Ice Cream Selection', price: '₹699' },
                    ].map((item) => (
                      <div key={item.name} className="flex justify-between items-center border-b border-white/10 pb-3">
                        <h4 className="font-montserrat text-white text-sm">{item.name}</h4>
                        <span className="font-montserrat text-[#C6A46C] text-sm font-semibold">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Menu;
