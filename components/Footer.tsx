
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-card-bg border-t border-gray-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-medium-text text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Data Science Masterminds. All Rights Reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#about" className="text-sm text-medium-text hover:text-white transition-colors">About</a>
            <a href="#services" className="text-sm text-medium-text hover:text-white transition-colors">Services</a>
            <a href="#programs" className="text-sm text-medium-text hover:text-white transition-colors">Programs</a>
            <a href="#contact" className="text-sm text-medium-text hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
