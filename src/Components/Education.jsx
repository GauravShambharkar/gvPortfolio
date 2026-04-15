import React from "react";
import { motion } from "framer-motion";

const EDUCATION_DATA = [
  {
    degree: "Bachelor of Computer Applications",
    institution: "University Name",
    duration: "2021 - 2024",
    description: "Specialized in Full-Stack Web Development and Software Engineering principles."
  },
  {
    degree: "Higher Secondary",
    institution: "School Name",
    duration: "2019 - 2021",
    description: "Completed with a focus on Mathematics and Computer Science."
  }
];

const Education = () => {
  return (
    <section id="education" className="w-[95%] min-h-screen flex items-center relative mx-auto my-10 bg-white/50 backdrop-blur-sm">
      <motion.h1 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-left text-6xl md:text-8xl font-black absolute -top-10 text-[#ca2f2f] tracking-tighter uppercase z-20"
      >
        EDUCATION,
      </motion.h1>

      <div className="w-[87%] mx-auto h-[75%] flex flex-col justify-center gap-12 p-4 md:p-10">
        <div className="space-y-12">
          {EDUCATION_DATA.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col md:flex-row gap-4 md:gap-12"
            >
              <div className="md:w-1/4">
                <span className="text-sm font-black tracking-widest text-[#ca2f2f] uppercase">{item.duration}</span>
              </div>
              <div className="md:w-3/4 space-y-2">
                <h2 className="text-2xl md:text-3xl font-black tracking-tighter uppercase text-zinc-900 leading-none">
                  {item.degree}
                </h2>
                <h3 className="text-lg md:text-xl font-bold text-zinc-600 uppercase italic">
                  {item.institution}
                </h3>
                <p className="text-zinc-500 font-medium italic text-base max-w-2xl">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
