
import React from 'react';
import { programs } from '../constants';
import type { Program } from '../types';

const ProgramCard: React.FC<{ program: Program }> = ({ program }) => {
  return (
    <div className={`bg-card-bg p-8 rounded-xl border-2 transition-all duration-300 ${program.isPopular ? 'border-primary shadow-2xl shadow-primary/20' : 'border-gray-800/50'}`}>
        {program.isPopular && (
            <span className="bg-primary text-white text-xs font-bold uppercase px-3 py-1 rounded-full absolute -top-4 right-6">Most Popular</span>
        )}
        <h3 className="text-2xl font-bold text-white">{program.title}</h3>
        <p className="text-medium-text mb-6">{program.tier} Track</p>

        <div className="my-8">
            <span className="text-5xl font-extrabold text-white">{program.price}</span>
            <span className="text-medium-text"> / {program.duration}</span>
        </div>
        
        <ul className="space-y-4 mb-8">
            {program.features.map((feature, index) => (
                <li key={index} className="flex items-center">
                    <svg className="w-5 h-5 text-accent mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    <span className="text-light-text">{feature}</span>
                </li>
            ))}
        </ul>

        <a href="#contact" className={`w-full text-center font-semibold py-3 px-8 rounded-lg transition-all ${program.isPopular ? 'bg-primary text-white hover:bg-primary-hover' : 'bg-gray-700/50 text-light-text hover:bg-primary hover:text-white'}`}>
            Enroll Now
        </a>
    </div>
  )
}

const Programs: React.FC = () => {
  return (
    <section id="programs" className="py-20 lg:py-32 bg-card-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Coaching Programs</h2>
          <p className="text-lg text-medium-text mt-4 max-w-2xl mx-auto">
            Choose the path that's right for your career goals. Limited spots available for each cohort.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {programs.map(program => <div className="relative" key={program.tier}><ProgramCard program={program} /></div>)}
        </div>
      </div>
    </section>
  );
};

export default Programs;
