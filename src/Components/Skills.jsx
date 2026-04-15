import React from "react";
import { motion } from "framer-motion";

const SKILLS_DATA = [
  "HTML5", "CSS", "JAVASCRIPT", "REACTJS", "TAILWIND", 
  "NODEJS", "EXPRESSJS", "MONGODB", "SQL", "GIT", 
  "Oracle", "JAVA", "PYTHON"
];

const Skills = () => {
  return (
    <section id="skills" className="w-[95%] min-h-screen flex items-center justify-center relative mx-auto my-10 bg-white/50 backdrop-blur-sm">
      <motion.h1 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-right text-6xl md:text-8xl font-black absolute right-0 -top-10 text-[#ca2f2f] tracking-tighter uppercase z-20"
      >
        SKILLS,
      </motion.h1>

      <div className="w-[87%] mx-auto h-[75%] flex flex-col items-center justify-center gap-12 p-4">
        <h2 className="text-3xl md:text-5xl font-black text-center tracking-tighter text-zinc-900 uppercase leading-none">
          TECHNICAL EXPERTISE <br />
          <span className="text-[#ca2f2f]">APPLIED IN REAL-WORLD APPS</span>
        </h2>

        <div className="flex flex-wrap gap-3 justify-center max-w-4xl">
          {SKILLS_DATA.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.1, rotate: 2 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="relative px-4 py-2 bg-white rounded-md group cursor-default shadow-sm hover:shadow-md transition-all duration-300"
            >
              <h3 className="text-xs font-black tracking-widest text-zinc-800 uppercase group-hover:text-red-500 transition-colors">
                {skill}
              </h3>
              <div className="size-1 animate-ping absolute bg-red-500 top-0 right-0 rounded-full" />
              <div className="size-1 absolute bg-red-500 top-0 right-0 rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
