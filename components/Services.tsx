
import React from 'react';
import { services } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Our Coaching Approach</h2>
          <p className="text-lg text-medium-text mt-4 max-w-2xl mx-auto">
            We offer a comprehensive, hands-on approach to ensure you're not just learning, but truly mastering data science.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-card-bg p-8 rounded-xl border border-gray-800/50 transition-all duration-300 hover:border-accent hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/10">
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-medium-text mb-4">{service.description}</p>
              <p className="text-light-text font-medium text-sm"><span className="text-accent font-bold">Benefits:</span> {service.benefits}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
