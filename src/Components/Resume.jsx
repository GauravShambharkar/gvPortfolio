import React from "react";
import { motion } from "framer-motion";
import { RiDownloadLine } from "react-icons/ri";

const Resume = () => {
  return (
    <section id="resume" className="w-[95%] min-h-screen flex items-center relative mx-auto my-10 bg-white/50 backdrop-blur-sm">
      <motion.h1 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-right text-6xl md:text-8xl font-black absolute right-0 -top-10 text-[#ca2f2f] tracking-tighter uppercase z-20"
      >
        RESUME,
      </motion.h1>

      <div className="w-[87%] mx-auto h-[75%] flex flex-col items-center justify-center gap-8 p-4 md:p-10">
        <h2 className="text-3xl md:text-6xl font-black text-center tracking-tighter text-zinc-900 uppercase leading-none">
          WANT TO SEE THE <br />
          <span className="text-[#ca2f2f] italic underline underline-offset-8">FULL STORY?</span>
        </h2>
        
        <p className="text-zinc-500 max-w-lg text-center font-medium italic text-lg">
          Download my resume to explore my full professional journey, technical certifications, and detailed project contributions.
        </p>

        <motion.a 
          href="#"
          download
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-4 px-10 py-5 bg-zinc-900 text-white rounded-xl font-black uppercase tracking-[0.2em] shadow-2xl hover:bg-red-600 transition-colors duration-300"
        >
          <RiDownloadLine size={24}/>
          Download CV
        </motion.a>
      </div>
    </section>
  );
};

export default Resume;
