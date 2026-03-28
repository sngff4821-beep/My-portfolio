import React from 'react';
import { CgProfile } from "react-icons/cg";
import { motion } from "framer-motion";

function About() {
  const cards = [
    { title: 'Web Development', desc: 'Design and implement responsive, scalable web applications.' },
    { title: 'Software Engineering', desc: 'Build maintainable and high-performance systems.' },
    { title: 'Project Management', desc: 'Plan and manage projects efficiently.' },
  ];

  return (
    <div className="w-full bg-slate-900 py-16 px-4 flex justify-center">
      <div className="max-w-6xl w-full text-white">

        {/* Title */}
        <motion.p
          className="text-center font-bold text-2xl pb-12"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About <span className="text-purple-500">Me</span>
        </motion.p>

        <div className="flex flex-col md:flex-row gap-8 md:gap-12">

          {/* Left Text */}
          <motion.div
            className="md:w-1/2 space-y-5"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xl font-bold">Devoted Software Engineer and Web Development</p>
            <p>
              I'm a student at Norton University. I aim to become a full-stack developer, building scalable, responsive, and impactful digital experiences.
            </p>
            <p>
              I focus on designing modern applications with clean UI and high performance.
            </p>
            <div className="flex gap-4 mt-4">
              <button className="p-2 rounded-2xl bg-purple-600/75 hover:scale-105 transition-transform duration-300">Get in Touch</button>
              <button className="p-2 rounded-2xl border-2 border-purple-600/75 hover:scale-105 transition-transform duration-300">Download Resume</button>
            </div>
          </motion.div>

          {/* Right Cards */}
          <div className="md:w-1/2 flex flex-col gap-4">
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                className="bg-gray-700/75 flex items-center gap-4 p-3 rounded-xl hover:scale-105 transition-transform duration-300"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="bg-gray-600/75 text-purple-600 p-4 rounded-full">
                  <CgProfile size={30} />
                </div>
                <div>
                  <p className="text-xl font-semibold">{card.title}</p>
                  <p className="text-sm">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

export default About;