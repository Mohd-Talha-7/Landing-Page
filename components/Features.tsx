
import React from 'react';
import { features } from '../constants';
import type { Feature } from '../types';

const SkillBar: React.FC<{ feature: Feature }> = ({ feature }) => {
    return (
        <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
                <span className="text-light-text font-semibold">{feature.name}</span>
                <span className="text-accent font-bold">{feature.percentage}%</span>
            </div>
            <div className="bg-gray-700 rounded-full h-2.5">
                <div 
                    className="bg-gradient-to-r from-primary to-accent h-2.5 rounded-full" 
                    style={{ width: `${feature.percentage}%` }}
                ></div>
            </div>
        </div>
    );
};

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 lg:py-32 bg-card-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
                 <img src="https://picsum.photos/600/500?random=data" alt="Data Visualization" className="rounded-xl shadow-2xl object-cover"/>
            </div>
            <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Why Choose Data Science Masterminds</h2>
                <p className="text-lg text-medium-text mb-8">
                    Our curriculum is designed and taught by industry experts, focusing on the most in-demand skills that companies are looking for right now.
                </p>
                {features.map((feature) => (
                    <SkillBar key={feature.name} feature={feature} />
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
