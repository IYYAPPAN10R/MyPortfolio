import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTypingEffect } from '../hooks/useTypingEffect';
import portfolioData from '../data/portfolio.json';

const PHOTO_THUMB = '/iyyappan-photo.jpg';
const PHOTO_FULL = '/iyyappan-photo.jpg';

const Hero = () => {
  const typingTexts = [
    portfolioData.personal.title,
    portfolioData.personal.subtitle,
    'Problem Solver',
    'Tech Enthusiast'
  ];
  
  const displayText = useTypingEffect(typingTexts, 100, 50, 2000);
  
  const [showModal, setShowModal] = useState(false);

  return (
    <section id="home" className="flex flex-col items-center justify-center min-h-[60vh] text-center bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Profile photo thumbnail */}
      <motion.div
        className="w-40 h-40 mb-6 rounded-lg overflow-hidden bg-gray-300 dark:bg-gray-700 flex items-center justify-center cursor-pointer border-2 border-gray-400 shadow"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, type: 'spring' }}
        onClick={() => setShowModal(true)}
        title="Click to view full photo"
      >
        <img
          src={PHOTO_THUMB}
          alt="Iyyappan R"
          className="object-cover w-full h-full"
        />
      </motion.div>
      <motion.h1
        className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7, type: 'spring' }}
      >
        Iyyappan R
      </motion.h1>
      <motion.div
        className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-6 max-w-xl mx-auto h-8 flex items-center justify-center"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.7, type: 'spring' }}
      >
        <span className="border-r-2 border-blue-600 pr-1 animate-pulse">
          {displayText}
        </span>
      </motion.div>
      <motion.a
        href="#projects"
        className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5, type: 'spring' }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        View My Work
      </motion.a>

      {/* Modal for full photo */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >
            <motion.img
              src={PHOTO_FULL}
              alt="Iyyappan R Full"
              className="max-h-[80vh] max-w-[90vw] rounded-lg shadow-lg border-4 border-white"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero; 