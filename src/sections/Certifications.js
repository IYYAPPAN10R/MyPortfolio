import React from 'react';
import { motion } from 'framer-motion';
import { FaCertificate, FaExternalLinkAlt } from 'react-icons/fa';

const certifications = [
  {
    title: 'Introduction to Cloud Computing',
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7242925942514327552/',
    badge: <FaCertificate className="text-yellow-500 text-4xl" />,
  },
  {
    title: 'Oracle APEX Cloud Developer',
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7351643425831575552/',
    badge: <FaCertificate className="text-blue-500 text-4xl" />,
  },
];

const cardVariants = {
  offscreen: { y: 40, opacity: 0 },
  onscreen: { y: 0, opacity: 1, transition: { type: 'spring', bounce: 0.2, duration: 0.8 } },
};

const Certifications = () => (
  <section id="certifications" className="py-20 bg-white dark:bg-gray-900">
    <div className="max-w-4xl mx-auto px-6">
      <h2 className="text-3xl font-bold mb-10 text-center">Certifications</h2>
      <div className="grid gap-8 md:grid-cols-2">
        {certifications.map((cert, idx) => (
          <motion.a
            key={cert.title}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-100 dark:bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col items-center hover:shadow-2xl transition group text-center"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.3 }}
            variants={cardVariants}
            whileHover={{ scale: 1.04, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
          >
            <div className="mb-4">{cert.badge}</div>
            <div className="text-lg font-semibold mb-2 text-blue-700 dark:text-blue-400">{cert.title}</div>
            <span className="flex items-center gap-1 text-blue-600 group-hover:underline text-sm">
              View Certification <FaExternalLinkAlt />
            </span>
          </motion.a>
        ))}
      </div>
    </div>
  </section>
);

export default Certifications; 