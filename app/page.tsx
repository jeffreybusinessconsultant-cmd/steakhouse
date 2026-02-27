import Hero from '@/components/Hero';
import Story from '@/components/Story';
import Menu from '@/components/Menu';
import ChefSpecial from '@/components/ChefSpecial';
import Events from '@/components/Events';
import Ingredients from '@/components/Ingredients';
import Testimonials from '@/components/Testimonials';
import Reservation from '@/components/Reservation';

// Luxury Steakhouse Homepage
export default function Home() {
  return (
    <main className="min-h-screen bg-[#0F0F0F]">
      <Hero />
      <Story />
      <Menu />
      <ChefSpecial />
      <Events />
      <Ingredients />
      <Testimonials />
      <Reservation />
    </main>
  );
}
