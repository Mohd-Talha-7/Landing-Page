
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setStatus('Thank you! We will get back to you shortly.');
      setFormData({ name: '', email: '', message: '' });
    } else {
      setStatus('Please fill out all fields.');
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Book Your Free Strategy Session</h2>
          <p className="text-lg text-medium-text mt-4 max-w-2xl mx-auto">
            Ready to take the next step? Let's talk about your goals and how we can help you achieve them.
          </p>
        </div>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 bg-card-bg p-8 md:p-12 rounded-xl border border-gray-800/50">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Contact Information</h3>
            <p className="text-medium-text mb-6">Reach out to us directly or follow our journey on social media.</p>
            <div className="space-y-4">
                <p className="flex items-center"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-accent" viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg> coach@datasciencemasters.com</p>
                <p className="flex items-center"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-accent" viewBox="0 0 20 20" fill="currentColor"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg> +1 (555) 123-4567</p>
            </div>
             <div className="flex space-x-4 mt-8">
              {/* Social Icons */}
             </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="sr-only">Name</label>
              <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} placeholder="Your Name" className="w-full bg-gray-800 border-2 border-gray-700 rounded-lg px-4 py-3 text-light-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
            </div>
            <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} placeholder="Your Email" className="w-full bg-gray-800 border-2 border-gray-700 rounded-lg px-4 py-3 text-light-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
            </div>
            <div>
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea name="message" id="message" rows={4} value={formData.message} onChange={handleChange} placeholder="Tell us about your goals" className="w-full bg-gray-800 border-2 border-gray-700 rounded-lg px-4 py-3 text-light-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"></textarea>
            </div>
            <button type="submit" className="w-full bg-primary text-white font-bold py-3 px-6 rounded-lg transition-transform hover:scale-105 hover:bg-primary-hover">
              Send Message
            </button>
            {status && <p className="text-center text-sm text-accent mt-4">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
