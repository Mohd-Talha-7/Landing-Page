
import React from 'react';
import type { Service, Feature, Testimonial, Program } from './types';

export const services: Service[] = [
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V7.618a1 1 0 011.447-.894L9 9m0 11l6-3m-6 3V9m6 8l5.447 2.724A1 1 0 0021 16.382V7.618a1 1 0 00-1.447-.894L15 9m-6 3h6m-6 3h6m6-3v8m0 0l-6-3m6 3l-6-3" /></svg>,
    title: "Strategic Career Path Planning",
    description: "Navigate your data science career with a personalized roadmap.",
    benefits: "Clarity on goals, optimized learning path, and targeted job applications."
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>,
    title: "Technical Skills Development",
    description: "Master the essential tools and technologies in data science.",
    benefits: "Hands-on expertise in Python, R, SQL, and machine learning frameworks."
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
    title: "Real-world Project Experience",
    description: "Build a portfolio of impactful projects that showcase your abilities.",
    benefits: "Practical problem-solving skills and a standout portfolio for employers."
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
    title: "Industry Mentorship",
    description: "Gain insights and guidance from experienced professionals.",
    benefits: "Networking opportunities, industry best practices, and career advice."
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
    title: "Interview Preparation",
    description: "Ace your interviews with mock sessions and expert feedback.",
    benefits: "Confidence in technical interviews, behavioral questions, and case studies."
  }
];

export const features: Feature[] = [
  { name: "Python & R Programming", percentage: 90 },
  { name: "Machine Learning", percentage: 85 },
  { name: "Data Visualization", percentage: 88 },
  { name: "Statistical Analysis", percentage: 92 },
  { name: "Business Intelligence", percentage: 85 }
];

export const testimonials: Testimonial[] = [
  {
    name: "Alex Johnson",
    before: "Junior Analyst",
    after: "Data Scientist at TechCorp",
    story: "The real-world project experience was a game-changer. I went from theoretical knowledge to building and deploying machine learning models, which directly led to my new role.",
    achievement: "+80% Salary Increase",
    imageUrl: "https://picsum.photos/100/100?random=1"
  },
  {
    name: "Samantha Lee",
    before: "Recent Graduate",
    after: "Machine Learning Engineer at FinTech Innovations",
    story: "The mentorship program connected me with an industry leader who guided me through the complexities of the field. The interview prep was crucial for landing my dream job.",
    achievement: "Landed Dream Job in 3 Months",
    imageUrl: "https://picsum.photos/100/100?random=2"
  },
  {
    name: "Michael Chen",
    before: "BI Developer",
    after: "Senior Data Analyst at eComm Giant",
    story: "Data Science Masterminds helped me pivot my career by focusing on strategic thinking and advanced statistical analysis. The structured curriculum filled all my knowledge gaps.",
    achievement: "Promoted to Senior Role",
    imageUrl: "https://picsum.photos/100/100?random=3"
  }
];

export const programs: Program[] = [
  {
    tier: "Beginner",
    title: "Data Foundations",
    duration: "12 Weeks",
    price: "$1,200",
    value: "Build a strong base",
    features: ["Python & SQL Fundamentals", "Statistics for Data Science", "Intro to Machine Learning", "2 Portfolio Projects", "Community Access"],
    isPopular: false
  },
  {
    tier: "Intermediate",
    title: "Advanced Practitioner",
    duration: "16 Weeks",
    price: "$2,500",
    value: "Become job-ready",
    features: ["Advanced ML Algorithms", "Data Engineering Basics", "Real-World Case Studies", "4 Portfolio Projects", "1-on-1 Mentorship", "Interview Prep"],
    isPopular: true
  },
  {
    tier: "Advanced",
    title: "Leadership Track",
    duration: "24 Weeks",
    price: "$4,800",
    value: "Lead data initiatives",
    features: ["MLOps & Deployment", "Advanced Model Tuning", "Data Strategy & Leadership", "Unlimited Mentorship", "Executive Presence Coaching", "Guaranteed Interviews"],
    isPopular: false
  }
];
