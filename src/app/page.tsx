import {Hero} from '@/components/Hero';
import { Footer } from '../components/Footer';
import { WhatWeDo } from '@/components/WhatWeDo';
import Services from '@/components/ServicesSection';
import ApproachSection from '@/components/ApproachSection';
import BrandSection from '@/components/BrandSection';
import Navbar from '@/components/Navbar';

const Home = () => {
  return (
    <main className="bg-[#142617] min-h-screen flex flex-col font-sans">
      {/* Navbar */}
      <Navbar />
      {/* Hero Section */}
      <Hero />
      {/* What We Do Section */}
      <WhatWeDo />
      {/* Services Section */}
     <Services />
      {/* Strategy Section */}
      <ApproachSection />
      <hr className="border-[#263328] my-0" />
      {/* Brand Fragmented Section */}
      <BrandSection />
      <hr className="border-[#263328] my-0" />
      {/* Footer */}

      <Footer />
    </main>
  );
}

export default Home;
