
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Features from './components/Features';
import SuccessStories from './components/SuccessStories';
import Programs from './components/Programs';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-dark-bg text-light-text font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Features />
        <SuccessStories />
        <Programs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
