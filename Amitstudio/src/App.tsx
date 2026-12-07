import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectGallery } from './components/ProjectGallery';
import { Services } from './components/Services';
import { FeaturedCaseStudy } from './components/FeaturedCaseStudy';
import { ProcessTimeline } from './components/ProcessTimeline';
import { Toolkit } from './components/Toolkit';
import { About } from './components/About';
import { CareerTimeline } from './components/CareerTimeline';
import { Advantages } from './components/Advantages';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [preselectedProjectType, setPreselectedProjectType] = useState<string>('אתר תדמית');

  const handleSelectProjectType = (type: string) => {
    setPreselectedProjectType(type);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F9FC] text-[#1C2B3A]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-[100] focus:rounded-xl focus:bg-[#173B60] focus:px-4 focus:py-2 focus:text-white"
        >
          דלג לתוכן הראשי
        </a>
        <Header />
        <main id="main-content">
          <Hero />
          <ProjectGallery />
          <Services onSelectService={handleSelectProjectType} />
          <FeaturedCaseStudy />
          <ProcessTimeline />
          <Toolkit />
          <About />
          <CareerTimeline />
          <Advantages />
          <FAQ />
          <Contact preselectedType={preselectedProjectType} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
