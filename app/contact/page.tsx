'use client';

import Reservation from '@/components/Reservation';
import Image from 'next/image';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <main className="min-h-screen bg-[#0F0F0F]">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] lg:h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80"
            alt="Restaurant contact"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F0F]/60 via-[#0F0F0F]/80 to-[#0F0F0F]" />
        </div>
        
        <div className="relative z-10 text-center px-6">
          <h1 className="font-greatVibes text-[#C6A46C] text-5xl lg:text-7xl mb-4">
            Contact Us
          </h1>
          <h2 className="font-playfair text-white text-4xl lg:text-6xl mb-6">
            Get In Touch
          </h2>
          <p className="font-montserrat text-[#B8B8B8] text-lg lg:text-xl max-w-3xl mx-auto">
            We'd love to hear from you. Reach out for reservations, inquiries, or feedback
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="bg-[#111111] py-24 lg:py-32">
        <div className="max-w-300 mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Info */}
            <div>
              <h2 className="font-playfair text-white text-4xl lg:text-5xl mb-8">
                Visit Us
              </h2>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="text-[#C6A46C] text-2xl">📍</div>
                  <div>
                    <h3 className="font-playfair text-white text-xl mb-2">Address</h3>
                    <p className="font-montserrat text-[#B8B8B8] leading-relaxed">
                      123 Gourmet Street<br />
                      Mumbai, Maharashtra 400001<br />
                      India
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="text-[#C6A46C] text-2xl">📞</div>
                  <div>
                    <h3 className="font-playfair text-white text-xl mb-2">Phone</h3>
                    <p className="font-montserrat text-[#B8B8B8]">+91 22 1234 5678</p>
                    <p className="font-montserrat text-[#B8B8B8]">+91 98765 43210</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="text-[#C6A46C] text-2xl">✉️</div>
                  <div>
                    <h3 className="font-playfair text-white text-xl mb-2">Email</h3>
                    <p className="font-montserrat text-[#B8B8B8]">info@steakhouse.com</p>
                    <p className="font-montserrat text-[#B8B8B8]">reservations@steakhouse.com</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="text-[#C6A46C] text-2xl">🕐</div>
                  <div>
                    <h3 className="font-playfair text-white text-xl mb-2">Hours</h3>
                    <p className="font-montserrat text-[#B8B8B8]">Monday - Thursday: 5:00 PM - 11:00 PM</p>
                    <p className="font-montserrat text-[#B8B8B8]">Friday - Sunday: 12:00 PM - 12:00 AM</p>
                  </div>
                </div>
              </div>
              
              {/* Social Media */}
              <div className="mt-12">
                <h3 className="font-playfair text-white text-xl mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  {['Facebook', 'Instagram', 'Twitter'].map((social) => (
                    <a
                      key={social}
                      href="#"
                      className="w-12 h-12 rounded-full backdrop-blur-xl bg-white/5 border border-white/10 flex items-center justify-center hover:border-[#C6A46C]/50 hover:bg-white/10 transition-all duration-300"
                      aria-label={social}
                    >
                      <span className="text-[#C6A46C]">
                        {social[0]}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="relative p-10 lg:p-12 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10">
              <h2 className="font-playfair text-white text-3xl lg:text-4xl mb-8">
                Send Us a Message
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="w-full px-6 py-4 rounded-lg bg-white/5 border border-white/10 text-white placeholder-[#B8B8B8] font-montserrat focus:border-[#C6A46C] focus:outline-none transition-colors"
                  />
                </div>
                
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    required
                    className="w-full px-6 py-4 rounded-lg bg-white/5 border border-white/10 text-white placeholder-[#B8B8B8] font-montserrat focus:border-[#C6A46C] focus:outline-none transition-colors"
                  />
                </div>
                
                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your Phone"
                    className="w-full px-6 py-4 rounded-lg bg-white/5 border border-white/10 text-white placeholder-[#B8B8B8] font-montserrat focus:border-[#C6A46C] focus:outline-none transition-colors"
                  />
                </div>
                
                <div>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 rounded-lg bg-white/5 border border-white/10 text-white font-montserrat focus:border-[#C6A46C] focus:outline-none transition-colors [&>option]:bg-[#1a1a1a] [&>option]:text-white"
                  >
                    <option value="" className="bg-[#1a1a1a] text-[#B8B8B8]">Select Subject</option>
                    <option value="reservation" className="bg-[#1a1a1a] text-white">Reservation</option>
                    <option value="private-event" className="bg-[#1a1a1a] text-white">Private Event</option>
                    <option value="feedback" className="bg-[#1a1a1a] text-white">Feedback</option>
                    <option value="other" className="bg-[#1a1a1a] text-white">Other</option>
                  </select>
                </div>
                
                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    rows={5}
                    required
                    className="w-full px-6 py-4 rounded-lg bg-white/5 border border-white/10 text-white placeholder-[#B8B8B8] font-montserrat focus:border-[#C6A46C] focus:outline-none transition-colors resize-none"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full px-8 py-4 font-montserrat text-sm tracking-wider text-[#0F0F0F] bg-[#C6A46C] rounded-full hover:bg-[#D4B57C] hover:shadow-[0_0_30px_rgba(198,164,108,0.4)] transition-all duration-300"
                >
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Reservation />
    </main>
  );
}
