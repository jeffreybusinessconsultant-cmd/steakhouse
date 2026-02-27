import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#0F0F0F] border-t border-white/10 py-16 lg:py-20">
      <div className="max-w-300 mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-4 gap-12 lg:gap-16">
          <div>
            <h4 className="font-playfair text-white text-2xl mb-6">Quick Links</h4>
            <ul className="font-montserrat text-[#B8B8B8] text-sm space-y-3">
              <li>
                <Link href="/" className="hover:text-[#C6A46C] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#C6A46C] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-[#C6A46C] transition-colors">
                  Our Menu
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-[#C6A46C] transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C6A46C] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-playfair text-white text-2xl mb-6">Location</h4>
            <address className="font-montserrat text-[#B8B8B8] text-sm leading-relaxed not-italic hover:text-white transition-colors">
              123 Gourmet Street<br />
              Mumbai, Maharashtra<br />
              400001<br />
              India
            </address>
          </div>

          <div>
            <h4 className="font-playfair text-white text-2xl mb-6">Working Hours</h4>
            <div className="font-montserrat text-[#B8B8B8] text-sm space-y-2">
              <p className="hover:text-white transition-colors">Mon - Thu: 6:00 PM - 11:00 PM</p>
              <p className="hover:text-white transition-colors">Fri - Sun: 12:00 PM - 12:00 AM</p>
            </div>
          </div>

          <div>
            <h4 className="font-playfair text-white text-2xl mb-6">Contact</h4>
            <div className="font-montserrat text-[#B8B8B8] text-sm space-y-3">
              <p>
                Phone:{' '}
                <Link 
                  href="tel:+912212345678" 
                  className="hover:text-[#C6A46C] transition-colors"
                >
                  +91 22 1234 5678
                </Link>
              </p>
              <p>
                Email:{' '}
                <Link 
                  href="mailto:info@steakhouse.com" 
                  className="hover:text-[#C6A46C] transition-colors"
                >
                  info@steakhouse.com
                </Link>
              </p>
              <div className="flex gap-3 mt-4">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-[#C6A46C] hover:bg-white/10 transition-all"
                  aria-label="Facebook"
                >
                  <span className="text-[#C6A46C]">f</span>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-[#C6A46C] hover:bg-white/10 transition-all"
                  aria-label="Instagram"
                >
                  <span className="text-[#C6A46C]">i</span>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-[#C6A46C] hover:bg-white/10 transition-all"
                  aria-label="Twitter"
                >
                  <span className="text-[#C6A46C]">t</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-center">
          <p className="font-montserrat text-[#B8B8B8] text-sm">
            &copy; {currentYear} Steakhouse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
