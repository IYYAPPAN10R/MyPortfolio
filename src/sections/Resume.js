import React from 'react';
import { motion } from 'framer-motion';
import { FaFilePdf } from 'react-icons/fa';

const RESUME_LINK = 'https://drive.google.com/file/d/1hFllJlLnngnK3zrMt6OLESWVO6VMcOw4/view?usp=drive_link';
const RESUME_THUMB = '/resume-thumbnail.jpg'; // Use the provided JPG thumbnail

const Resume = () => (
  <section id="resume" className="py-20 bg-gray-50 dark:bg-gray-900">
    <div className="max-w-3xl mx-auto px-6">
      <motion.div
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 flex flex-col items-center"
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ type: 'spring', bounce: 0.2, duration: 0.8 }}
      >
        <h2 className="text-3xl font-bold mb-4 text-center">Resume</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-6 text-center">
          Click the thumbnail below to view my full resume (PDF).
        </p>
        <a
          href={RESUME_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col items-center"
        >
          <img
            src={RESUME_THUMB}
            alt="Resume Thumbnail"
            className="w-40 h-56 object-cover rounded-lg shadow-lg border-2 border-gray-200 dark:border-gray-700 group-hover:scale-105 transition-transform mb-2"
          />
          <span className="flex items-center gap-2 text-blue-600 group-hover:underline mt-1">
            <FaFilePdf /> View PDF
          </span>
        </a>
      </motion.div>
    </div>
  </section>
);

export default Resume; 