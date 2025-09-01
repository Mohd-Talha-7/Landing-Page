import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-dark-bg opacity-90 z-10"></div>
        <div className="absolute inset-0 z-0">
             <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-dark-bg to-gray-800"></div>
             <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
             <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
             <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-400 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>
        <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-4">
                Transform Your Data Skills Into <span className="text-accent">Career Success</span>
            </h1>
            <p className="text-lg md:text-xl text-medium-text max-w-3xl mx-auto mb-8">
                We guide you to create a strategic path to become a data-driven leader enriching your career and life
            </p>
            <div className="mb-8">
                <a href="#contact" className="bg-primary text-white font-bold py-4 px-10 rounded-full text-lg transition-transform hover:scale-105 hover:bg-primary-hover shadow-lg shadow-primary/30">
                    Start Your Data Journey
                </a>
            </div>
            <p className="text-medium-text font-semibold">
                Zakaul Haque from Ameego Labs, Data Science Coach
            </p>
        </div>
    </section>
  );
};

export default Hero;