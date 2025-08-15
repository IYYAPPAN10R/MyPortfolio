import React from 'react';
import { motion } from 'framer-motion';
import DynamicSkillBar from '../components/DynamicSkillBar';
import portfolioData from '../data/portfolio.json';

const skillCategories = {
  'Frontend': portfolioData.skills.filter(skill => skill.category === 'Frontend'),
  'Backend': portfolioData.skills.filter(skill => skill.category === 'Backend'),
  'Database': portfolioData.skills.filter(skill => skill.category === 'Database'),
  'Tools': portfolioData.skills.filter(skill => skill.category === 'Tools'),
  'Programming': portfolioData.skills.filter(skill => skill.category === 'Programming'),
  'Design': portfolioData.skills.filter(skill => skill.category === 'Design')
};

const Skills = () => (
  <section id="skills" className="py-20 bg-white dark:bg-gray-900">
    <div className="max-w-5xl mx-auto px-6">
      <h2 className="text-3xl font-bold mb-10 text-center">Skills</h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(skillCategories).map(([category, skills], categoryIdx) => (
          skills.length > 0 && (
            <motion.div
              key={category}
              className="mb-8"
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.3 }}
              variants={{
                offscreen: { y: 30, opacity: 0 },
                onscreen: { y: 0, opacity: 1, transition: { delay: categoryIdx * 0.1, duration: 0.6 } },
              }}
            >
              <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 border-b border-gray-300 dark:border-gray-600 pb-2">
                {category}
              </h4>
              <div className="space-y-3">
                {skills.map((skill, skillIdx) => (
                  <DynamicSkillBar 
                    key={skill.name} 
                    skill={skill} 
                    delay={categoryIdx * 200 + skillIdx * 100}
                  />
                ))}
              </div>
            </motion.div>
          )
        ))}
      </div>
    </div>
  </section>
);

export default Skills;