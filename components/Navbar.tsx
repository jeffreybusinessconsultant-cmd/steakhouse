'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!navRef.current) return;

    // Entrance animation
    gsap.from(navRef.current, {
      y: -100,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    });

    // Scroll-based background change
    ScrollTrigger.create({
      start: 'top -80',
      end: 99999,
      onUpdate: (self) => {
        if (navRef.current) {
          if (self.direction === 1 && self.progress > 0) {
            navRef.current.classList.add('scrolled');
          } else if (self.progress === 0) {
            navRef.current.classList.remove('scrolled');
          }
        }
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const menuItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Menu', href: '/menu' },
    { label: 'Events', href: '/events' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-black/80 backdrop-blur-xl shadow-lg"
    >
      <div className="max-w-300 mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          <Link 
            href="/" 
            className="font-playfair text-2xl lg:text-3xl text-white font-bold tracking-wide hover:text-[#C6A46C] transition-colors"
            aria-label="Steakhouse Home"
          >
            Steakhouse
          </Link>

          <div className="hidden lg:flex items-center gap-12">
            <ul className="flex items-center gap-10">
              {menuItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="relative text-white font-montserrat text-sm tracking-wide group"
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C6A46C] transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/contact"
              className="relative px-8 py-3 font-montserrat text-sm tracking-wider text-white border border-[#C6A46C] rounded-full overflow-hidden group"
            >
              <span className="relative z-10">RESERVE</span>
              <span className="absolute inset-0 bg-[#C6A46C] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </Link>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden flex flex-col gap-1.5 w-8 h-8 justify-center items-center"
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span className={`w-6 h-0.5 bg-white transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-6 h-0.5 bg-white transition-all ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-0.5 bg-white transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/10">
          <ul className="px-6 py-8 space-y-6">
            {menuItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-white font-montserrat text-base hover:text-[#C6A46C] transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-center px-8 py-3 font-montserrat text-sm tracking-wider text-white border border-[#C6A46C] rounded-full hover:bg-[#C6A46C] transition-colors"
              >
                RESERVE
              </Link>
            </li>
          </ul>
        </div>
      )}

      <style jsx>{`
        nav.scrolled {
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(20px);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
