import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Diagnosis from './components/Diagnosis';
import Difference from './components/Difference';
import Methodology from './components/Methodology';
import Story from './components/Story';
import Numbers from './components/Numbers';
import Tracks from './components/Tracks';
import ActionBanner from './components/ActionBanner';
import Testimonials from './components/Testimonials';
import MediaLogos from './components/MediaLogos';
import TargetAudience from './components/TargetAudience';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main>
        <Hero />
        <Diagnosis />
        <Difference />
        <Methodology />
        <Story />
        <Numbers />
        <Tracks />
        <ActionBanner />
        <Testimonials />
        <MediaLogos />
        <TargetAudience />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
