import React from 'react';
import { motion } from "framer-motion";

function MySkill() {
  const skills = [
    { name: 'HTML/CSS', percent: 90, color: 'bg-blue-500' },
    { name: 'JavaScript', percent: 75, color: 'bg-yellow-400' },
    { name: 'React', percent: 80, color: 'bg-cyan-500' },
    { name: 'C#', percent: 73, color: 'bg-cyan-500' },
    { name: 'C++', percent: 85, color: 'bg-cyan-500' },
    { name: 'Python', percent: 60, color: 'bg-cyan-500' },
    { name: 'MySQL', percent: 57, color: 'bg-cyan-500' },
  ];

  return (
    <div className="w-full py-16 bg-slate-900 flex justify-center px-4">
      <div className="max-w-6xl w-full text-white">
        <p className="text-2xl font-bold text-center mb-6">
          My <span className="text-purple-700">Skill</span>
        </p>

        {/* Skills */}
        <div className="space-y-5">
          {skills.map((skill) => (
            <div key={skill.name}>
              <p className="flex justify-between text-sm md:text-base">{skill.name} <span>{skill.percent}%</span></p>
              <div className="w-full h-2 bg-gray-300 rounded overflow-hidden">
                <motion.div
                  className={`h-2 rounded ${skill.color}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.percent}%` }}
                  transition={{ duration: 1 }}
                  viewport={{ once: true }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MySkill;