import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaCode } from 'react-icons/fa';

const achievements = [
  {
    title: 'LeetCode Problem Solving',
    icon: <FaCode className="text-yellow-500 text-4xl" />,
    description: 'Solved 150+ problems on LeetCode, strengthening my data structures and algorithms skills.',
    link: 'https://leetcode.com/u/IYYAPPAN--R/',
  },
  {
    title: 'Hackathon Participation',
    icon: <FaTrophy className="text-blue-500 text-4xl" />,
    description: 'Participated in national-level hackathons, collaborating with teams to build innovative solutions.',
    link: null,
  },
];

const cardVariants = {
  offscreen: { y: 40, opacity: 0 },
  onscreen: { y: 0, opacity: 1, transition: { type: 'spring', bounce: 0.2, duration: 0.8 } },
};

const Achievements = () => (
  <section id="achievements" className="py-20 bg-gray-50 dark:bg-gray-900">
    <div className="max-w-4xl mx-auto px-6">
      <h2 className="text-3xl font-bold mb-10 text-center">Achievements</h2>
      <div className="grid gap-8 md:grid-cols-2">
        {achievements.map((ach, idx) => (
          ach.link ? (
            <motion.a
              key={ach.title}
              href={ach.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-100 dark:bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col items-center hover:shadow-2xl transition group text-center cursor-pointer"
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
              whileHover={{ scale: 1.04, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
            >
              <div className="mb-4">{ach.icon}</div>
              <div className="text-lg font-semibold mb-2 text-blue-700 dark:text-blue-400">{ach.title}</div>
              <div className="text-gray-700 dark:text-gray-300 text-sm">{ach.description}</div>
              <span className="text-blue-600 group-hover:underline text-xs mt-2">View LeetCode Profile</span>
            </motion.a>
          ) : (
            <motion.div
              key={ach.title}
              className="bg-gray-100 dark:bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col items-center hover:shadow-2xl transition group text-center"
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
              whileHover={{ scale: 1.04, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
            >
              <div className="mb-4">{ach.icon}</div>
              <div className="text-lg font-semibold mb-2 text-blue-700 dark:text-blue-400">{ach.title}</div>
              <div className="text-gray-700 dark:text-gray-300 text-sm">{ach.description}</div>
            </motion.div>
          )
        ))}
      </div>
    </div>
  </section>
);

export default Achievements; 