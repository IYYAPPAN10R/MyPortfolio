import React from 'react';

const About = () => (
  <section id="about" className="py-20 bg-white dark:bg-gray-900">
    <div className="max-w-4xl mx-auto px-6">
      <h2 className="text-3xl font-bold mb-6 text-center">About Me</h2>
      <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-8 shadow-lg flex flex-col md:flex-row gap-8 items-center">
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-2">Passionate Full-Stack Developer</h3>
          <p className="mb-4 text-gray-700 dark:text-gray-300">
            I’m a self-driven B.Tech Information Technology student (3rd Year) at Kongu Engineering College, with strong fundamentals in data structures, algorithms, and full-stack web development (MERN). I love building real-world projects and solving problems with code. Currently seeking opportunities to contribute as a Software Engineering Intern and grow my skills in a collaborative environment.
          </p>
          <ul className="mb-4 text-gray-700 dark:text-gray-300 list-disc list-inside">
            <li><b>College:</b> Kongu Engineering College (2023–2027), CGPA: 8.56/10</li>
            <li><b>Interests:</b> Web development, UI/UX, automation, and cloud computing</li>
            <li><b>Fun Fact:</b> I love optimizing user experiences and have a knack for creative problem-solving!</li>
          </ul>
          <div className="flex flex-wrap gap-4 mt-4">
            <a href="mailto:iyyappanr281105@gmail.com" className="text-blue-600 hover:underline">iyyappanr281105@gmail.com</a>
            <span className="text-gray-500">|</span>
            <a href="https://www.linkedin.com/in/iyyappan-r-3b1390321/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">LinkedIn</a>
            <span className="text-gray-500">|</span>
            <span className="text-gray-700 dark:text-gray-300">+91 90438 98589</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About; 