import React from 'react';
import Hero from '@/components/Hero';
import ServicesSection from '@/components/ServicesSection';
import ProjectSection from '@/components/ProjectSection';
import FinalCta from '@/components/FinalCta';
import Footer from '@/components/Footer';
import MotionOnScroll from '@/components/MotionOnScroll';

export default function HomePage() {
  return (
    <>
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <ServicesSection />
        <ProjectSection />
        <FinalCta />
      </main>
      <Footer />
      <MotionOnScroll />
    </>
  );
}
