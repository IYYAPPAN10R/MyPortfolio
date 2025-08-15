import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const DynamicSkillBar = ({ skill, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  const getSkillColor = (category) => {
    const colors = {
      'Frontend': 'bg-blue-500',
      'Backend': 'bg-green-500',
      'Database': 'bg-purple-500',
      'Programming': 'bg-orange-500',
      'Tools': 'bg-red-500',
      'Design': 'bg-pink-500'
    };
    return colors[category] || 'bg-gray-500';
  };

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {skill.name}
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {skill.level}%
        </span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <motion.div
          className={`h-2 rounded-full ${getSkillColor(skill.category)}`}
          initial={{ width: 0 }}
          animate={{ width: isVisible ? `${skill.level}%` : 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </div>
      <span className="text-xs text-gray-400 dark:text-gray-500 mt-1">
        {skill.category}
      </span>
    </div>
  );
};

export default DynamicSkillBar;
