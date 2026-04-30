import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Features from '@/components/Features';
import Menu from '@/components/Menu';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import Location from '@/components/Location';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 selection:bg-amber-200 selection:text-stone-900">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Menu />
      <Gallery />
      <Reviews />
      <Location />
      <Footer />
    </main>
  );
}
