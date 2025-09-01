
import React from 'react';
import { testimonials } from '../constants';

const SuccessStories: React.FC = () => {
  return (
    <section id="success" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-white">From Learner to Leader</h2>
          <p className="text-lg text-medium-text mt-4 max-w-2xl mx-auto">
            Our students have transformed their careers. Here are some of their stories.
          </p>
        </div>
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 top-0 h-full w-0.5 bg-gray-700 hidden md:block" />

          {testimonials.map((testimonial, index) => (
            <div key={index} className="mb-8 flex justify-between items-center w-full flex-wrap"
                 style={{ flexDirection: index % 2 === 0 ? 'row' : 'row-reverse' }}>
              <div className="order-1 w-5/12 hidden md:block"></div>
              
              {/* Timeline Circle */}
              <div className="z-10 flex items-center order-1 bg-accent shadow-xl w-8 h-8 rounded-full hidden md:flex justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </div>

              <div className="order-1 bg-card-bg rounded-xl shadow-xl w-full md:w-5/12 p-6 border border-gray-800/50">
                <div className="flex items-start mb-4">
                    <img src={testimonial.imageUrl} alt={testimonial.name} className="w-16 h-16 rounded-full mr-4 border-2 border-accent" />
                    <div>
                        <h3 className="text-xl font-bold text-white">{testimonial.name}</h3>
                        <p className="text-sm text-medium-text">{testimonial.before} → <span className="font-semibold text-accent">{testimonial.after}</span></p>
                    </div>
                </div>
                <p className="text-light-text mb-4 italic">"{testimonial.story}"</p>
                <div className="bg-gray-800/50 text-accent font-bold text-center py-2 px-4 rounded-full text-sm">
                  {testimonial.achievement}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
