import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-32 bg-card-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">About Ameego Labs</h2>
            <p className="text-lg text-medium-text mb-6">
              Transform data into success with our tailored approach to data science coaching. We focus on building not just technical skills, but the strategic mindset required to solve real-world business problems and become an invaluable asset to any organization.
            </p>
            <blockquote className="border-l-4 border-accent pl-6 py-2 my-8">
              <p className="text-light-text italic text-lg">
                "The human brain starts working the moment you are born and never stops until you stand up to speak in public."
              </p>
            </blockquote>
            <a href="#programs" className="bg-transparent border-2 border-primary text-primary font-semibold py-3 px-8 rounded-lg transition-all hover:bg-primary hover:text-white">
                View Our Programs
            </a>
          </div>
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full blur-xl"></div>
              <img
                src="https://picsum.photos/400/400?random=coach"
                alt="Zakaul Haque from Ameego Labs, Data Science Coach"
                className="relative w-full h-full object-cover rounded-full shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;