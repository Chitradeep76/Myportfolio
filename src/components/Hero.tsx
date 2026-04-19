import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Download, Terminal } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Hero: React.FC = () => {
  const { name, title, summary } = resumeData.basics;

  const handleScroll = () => {
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownload = () => {
    // Simulating download or routing to a resume view
    alert("In a real app, this would download a PDF or navigate to a printable route.");
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-start px-8 sm:px-16 lg:px-24 text-left pt-20 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mb-4 flex items-center space-x-2 text-[12px] uppercase tracking-[4px] text-cyan-400 font-bold"
      >
        <Terminal size={14} />
        <span>Available for new opportunities</span>
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="font-display font-[800] text-7xl sm:text-8xl lg:text-[110px] tracking-[-4px] leading-[0.9] mb-4"
      >
        <span className="block text-white uppercase">{name.split(' ')[0]}</span>
        <span className="block text-cyan-400 uppercase">{name.split(' ').slice(1).join(' ')}</span>
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="font-sans text-lg sm:text-xl text-[#8892B0] font-bold mb-6 uppercase tracking-[2px]"
      >
        {title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="max-w-[500px] text-[#8892B0] font-sans leading-[1.6] text-lg mb-10"
      >
        {summary}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="flex flex-col sm:flex-row items-center justify-start gap-5 w-full"
      >
        <button 
          onClick={handleScroll}
          className="group px-8 py-4 bg-cyan-400 text-[#030305] text-[12px] font-bold uppercase tracking-[2px] rounded-[2px] transition-all hover:bg-cyan-300 w-full sm:w-auto flex items-center justify-center cursor-pointer"
        >
          View Experience
          <ArrowDown size={16} className="ml-2 group-hover:translate-y-1 transition-transform" />
        </button>
        
        <button 
          onClick={handleDownload}
          className="group px-8 py-4 bg-transparent border border-cyan-400 text-cyan-400 text-[12px] font-bold uppercase tracking-[2px] rounded-[2px] transition-all hover:bg-cyan-400/10 w-full sm:w-auto flex items-center justify-center cursor-pointer"
        >
          <Download size={16} className="mr-2" />
          Download Resume
        </button>
      </motion.div>

      {/* Decorative scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-8 sm:left-16 lg:left-24 flex items-center gap-3 text-[10px] uppercase tracking-[3px] text-[#8892B0]"
      >
        <div className="w-10 h-px bg-cyan-400" />
        Scroll to discover
      </motion.div>
    </section>
  );
};
