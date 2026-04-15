import React from "react";
import { RiGithubFill, RiExternalLinkLine } from "react-icons/ri";
import { motion } from "framer-motion";

const RecentWork = () => {
  return (
    <section id="work" className="w-[95%] min-h-screen flex items-center relative mx-auto my-10 bg-white/50 backdrop-blur-sm">
      <motion.h1 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-left text-6xl md:text-8xl font-black absolute -top-10 text-[#ca2f2f] tracking-tighter uppercase z-20"
      >
        RECENT WORK,
      </motion.h1>

      <div className="w-[87%] mx-auto py-20 flex flex-col gap-8 h-full">
        {/* The Grid - Main Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-[7fr_3fr] lg:grid-rows-2 gap-4 h-full lg:h-[45rem]">
          {/* Main Project */}
          <div className="lg:row-span-2 rounded-xl overflow-hidden group relative flex flex-col bg-white">
            <div className="p-6 flex justify-between items-center">
              <h2 className="text-xl font-black tracking-tighter uppercase">LearnLift - Learning Path</h2>
              <div className="flex gap-2">
                <a href="#" className="p-2 hover:text-red-500 transition-colors"><RiGithubFill size={24}/></a>
                <a href="#" className="p-2 hover:text-red-500 transition-colors"><RiExternalLinkLine size={24}/></a>
              </div>
            </div>
            <div className="flex-1 overflow-hidden relative">
              <img 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 group-hover:scale-105" 
                src="https://i.pinimg.com/736x/5b/a4/7c/5ba47c37f30be28690432cc79a9222e5.jpg" 
                alt="LearnLift" 
              />
              <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                {["REACT", "NODE", "MONGODB"].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white/90 backdrop-blur-md text-[10px] font-black tracking-widest rounded ">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Secondary Projects */}
          <div className=" rounded-xl overflow-hidden group relative flex flex-col bg-white">
            <div className="p-4">
              <h2 className="text-sm font-black tracking-tighter uppercase">Backend Directory Generator</h2>
            </div>
            <div className="flex-1 overflow-hidden">
               <img 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 group-hover:scale-105" 
                src="https://i.pinimg.com/736x/5b/a4/7c/5ba47c37f30be28690432cc79a9222e5.jpg" 
                alt="Backend" 
              />
            </div>
          </div>

          <div className=" rounded-xl overflow-hidden group relative flex flex-col bg-white">
            <div className="p-4">
              <h2 className="text-sm font-black tracking-tighter uppercase">Movies exploration platform</h2>
            </div>
            <div className="flex-1 overflow-hidden">
               <img 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 group-hover:scale-105" 
                src="https://i.pinimg.com/1200x/7d/05/58/7d0558f260a76d1f6a942549b0e37f3d.jpg" 
                alt="Movies" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecentWork;
