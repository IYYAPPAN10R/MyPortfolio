import React, { useState } from 'react';
import { motion } from 'framer-motion';
import portfolioData from '../data/portfolio.json';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const projects = portfolioData.projects;
  
  const categories = ['All', ...new Set(projects.map(project => project.category))];
  
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.category === filter);

const cardVariants = {
  offscreen: { y: 40, opacity: 0 },
  onscreen: { y: 0, opacity: 1, transition: { type: 'spring', bounce: 0.2, duration: 0.8 } },
};

  return (
  <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900">
    <div className="max-w-6xl mx-auto px-6">
      <h2 className="text-3xl font-bold mb-6 text-center">Projects</h2>
      
      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {categories.map(category => (
          <motion.button
            key={category}
            onClick={() => setFilter(category)}
            className={`px-4 py-2 rounded-full transition-all duration-200 ${
              filter === category
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {category}
          </motion.button>
        ))}
      </div>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, idx) => (
          <motion.div
            key={project.title}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col hover:shadow-2xl transition relative group"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.3 }}
            variants={cardVariants}
            whileHover={{ scale: 1.03, boxShadow: '0 8px 32px rgba(0,0,0,0.15)' }}
          >
            <div className="h-32 w-full bg-gray-200 dark:bg-gray-700 rounded-lg mb-4 flex items-center justify-center text-4xl text-gray-400 overflow-hidden">
              {project.image ? (
                <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              ) : (
                <span>📱</span>
              )}
            </div>
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <span className={`px-2 py-1 text-xs rounded-full ${
                project.status === 'Completed' 
                  ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                  : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
              }`}>
                {project.status}
              </span>
            </div>
            <div className="text-sm text-gray-500 mb-2">
              {project.period} | <span className="font-medium text-blue-600">{project.category}</span>
            </div>
            <div className="flex flex-wrap gap-1 mb-3">
              {project.tech.map((tech, i) => (
                <span key={i} className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 rounded">
                  {tech}
                </span>
              ))}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300 mb-2"><b>Role:</b> {project.role}</div>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 text-sm">
              {project.description.map((desc, i) => (
                <li key={i}>{desc}</li>
              ))}
            </ul>
            <div className="flex gap-4 mt-auto">
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm">GitHub</a>
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm">Demo</a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
  );
};

export default Projects; 