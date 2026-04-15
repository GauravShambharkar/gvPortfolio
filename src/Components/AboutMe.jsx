import React from "react";
import { motion } from "framer-motion";

const AboutMe = () => {
  return (
    <section id="about" className="w-[95%] min-h-screen flex items-center relative mx-auto my-10 bg-white/50 backdrop-blur-sm">
      <motion.h1 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-left text-6xl md:text-8xl font-black absolute top-1 md:-top-10 text-[#ca2f2f] tracking-tighter uppercase z-20"
      >
        ABOUT ME,
      </motion.h1>
      <div className="w-[87%] mx-auto h-[75%] flex flex-col justify-center gap-6 p-4 md:p-10">
        <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-zinc-900 uppercase leading-none">
          I craft digital experiences <br/>
          <span className="text-[#ca2f2f] italic underline decoration-zinc-900 decoration-4 underline-offset-8">with precision</span>
        </h2>
        <div className="max-w-3xl space-y-4 text-zinc-600 font-medium text-lg leading-relaxed italic">
          <p>
            Hello! I'm Gaurav, a developer who believes in the power of clean code and creative problem-solving. 
            My approach blends technical rigor with a keen eye for aesthetics, ensuring that every project of 
            mine not only works perfectly but also looks stunning.
          </p>
          <p>
            I specialize in full-stack development, moving fluidly between robust backend architectures 
            and pixel-perfect frontend implementations.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;

