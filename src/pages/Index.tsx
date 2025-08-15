

import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PlatformsSection from '@/components/PlatformsSection';
import ShowcaseSection from '@/components/ShowcaseSection';
import ResearchSection from '@/pages/ResearchSection';

import FreelanceSection from '@/pages/FreelanceSection';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <PlatformsSection />
      <ShowcaseSection />
      <ResearchSection />
      
      <FreelanceSection />
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Index;
