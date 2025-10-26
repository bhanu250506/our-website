import React from 'react'
import Footer from './components/Footer'
import Header from './components/HeaderComponent'
import Hero from './Screen/HeroSection';
import Services from './Screen/ServiceSection';
import Testimonials from './testimonial/testimonial';
import Portfolio from './components/portfolioSection';
import Process from './Screen/ProcessSection';
import Contact from './Screen/contactSection';
import useSmoothScroll from './hooks/useSmoothScroll';


const App = () => {
  useSmoothScroll();

  return (
    <div className="bg-[#0f0f11] text-slate-200 font-inter selection:bg-indigo-500/30">
      <Header />
      <main className="overflow-hidden">
        <Hero />
        <Services />
        <Portfolio />
        <Testimonials />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
