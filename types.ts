
import React from 'react';

export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  benefits: string;
}

export interface Feature {
  name: string;
  percentage: number;
}

export interface Testimonial {
  name: string;
  before: string;
  after: string;
  story: string;
  achievement: string;
  imageUrl: string;
}

export interface Program {
  tier: string;
  title: string;
  duration: string;
  price: string;
  value: string;
  features: string[];
  isPopular: boolean;
}
