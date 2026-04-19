import React from 'react';
import resumeData from '../data/resume.json';

export const Footer: React.FC = () => {
  return (
    <footer className="py-8 border-t border-white/5 text-center bg-[#030305] relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[3px] text-[#8892B0]">
        <p>&copy; {new Date().getFullYear()} {resumeData.basics.name}. ALL RIGHTS RESERVED.</p>
        <p className="mt-4 md:mt-0">Built with React, Tailwind & Framer Motion</p>
      </div>
    </footer>
  );
};
