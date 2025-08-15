import React from 'react';
import ContactForm from '../components/ContactForm';
import portfolioData from '../data/portfolio.json';

const Contact = () => (
  <section id="contact" className="py-20 bg-white dark:bg-gray-900">
    <div className="max-w-3xl mx-auto px-6">
      <h2 className="text-3xl font-bold mb-10 text-center">Contact</h2>
      <p className="mb-6 text-gray-700 dark:text-gray-300">
        I'm always open to discussing new opportunities, collaborations, or just having a chat about technology!
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h4 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">Get in Touch</h4>
          <div className="space-y-4">
            <div className="flex items-center">
              <span className="text-blue-600 mr-3 text-xl">📧</span>
              <a href={`mailto:${portfolioData.personal.email}`} className="text-blue-600 hover:underline">
                {portfolioData.personal.email}
              </a>
            </div>
            <div className="flex items-center">
              <span className="text-blue-600 mr-3 text-xl">📱</span>
              <span className="text-gray-700 dark:text-gray-300">{portfolioData.personal.phone}</span>
            </div>
            <div className="flex items-center">
              <span className="text-blue-600 mr-3 text-xl">🔗</span>
              <a href={portfolioData.personal.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                LinkedIn Profile
              </a>
            </div>
            <div className="flex items-center">
              <span className="text-blue-600 mr-3 text-xl">💻</span>
              <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                GitHub Profile
              </a>
            </div>
            <div className="flex items-center">
              <span className="text-blue-600 mr-3 text-xl">📍</span>
              <span className="text-gray-700 dark:text-gray-300">{portfolioData.personal.location}</span>
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">Send a Message</h4>
          <ContactForm />
        </div>
      </div>
    </div>
  </section>
);

export default Contact;