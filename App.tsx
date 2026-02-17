
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import FlooringAdvisor from './components/FlooringAdvisor';
import ImageEditor from './components/ImageEditor';
import ProjectGallery from './components/ProjectGallery';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-bonewhite selection:bg-gold selection:text-white">
      <Header />
      
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Catalog Section */}
        <Catalog />

        {/* Flooring Advisor (Interactive Quiz) */}
        <FlooringAdvisor />

        {/* AI Image Editor (Gemini Powered) */}
        <ImageEditor />

        {/* Project Gallery (Carousel) */}
        <ProjectGallery />
      </main>

      {/* Contact and Location Footer */}
      <Footer />
    </div>
  );
}

export default App;
