import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../sections/Hero';
import Trustsection from '../sections/Trustsection';
import Stats from '../sections/Stats';
import PopularDestinations from '../sections/PopularDestinations';
import Cartype from '../sections/Cartype';
import Travelsolutions from '../sections/Travelsolutions';
import Whychooseus from '../sections/Whychooseus';
import Testimonial from '../sections/Testimonial';
import CTA from '../sections/CTA';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F2E4DE] text-[#241915]">
      <Navbar />
      <main>
        <Hero />
        <Trustsection />
        <Stats />
        <PopularDestinations /> 
        <Cartype />
        <Travelsolutions />
        <Whychooseus />
        <Testimonial />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
