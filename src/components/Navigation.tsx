import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
  ];

  const { links, email } = resumeData.basics;

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'py-4 glass-panel border-b-0' : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#" className="font-display font-[900] tracking-[-2px] text-[28px] border-2 border-cyan-400 px-[10px] py-[4px] rounded-[4px] text-cyan-400 flex items-center justify-center leading-none">
            CG
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <ul className="flex space-x-8 text-[13px] uppercase tracking-[2px] font-bold text-[#8892B0]">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-cyan-400 transition-colors relative group">
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-cyan-400 transition-all group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center space-x-4 pl-8 border-l border-white/10">
              <a href={links.find(l => l.name === 'GitHub')?.url} target="_blank" rel="noreferrer" className="text-[#8892B0] hover:text-cyan-400 transition-colors">
                <Github size={18} />
              </a>
              <a href={links.find(l => l.name === 'LinkedIn')?.url} target="_blank" rel="noreferrer" className="text-[#8892B0] hover:text-cyan-400 transition-colors">
                <Linkedin size={18} />
              </a>
               <a href={`mailto:${email}`} className="text-[#8892B0] hover:text-cyan-400 transition-colors">
                <Mail size={18} />
              </a>
            </div>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-gray-300 hover:text-white"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <button 
              className="absolute top-6 right-6 text-gray-400 hover:text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={28} />
            </button>
            <nav className="flex flex-col items-center space-y-8">
              {navLinks.map((link, i) => (
                <motion.a 
                  key={link.name}
                  href={link.href} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-display text-3xl font-light hover:text-blue-400 transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex items-center space-x-6 pt-8 mt-8 border-t border-white/10 w-full justify-center"
              >
                 <a href={links.find(l => l.name === 'GitHub')?.url} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white">
                  <Github size={24} />
                </a>
                <a href={links.find(l => l.name === 'LinkedIn')?.url} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white">
                  <Linkedin size={24} />
                </a>
                 <a href={`mailto:${email}`} className="text-gray-400 hover:text-white">
                  <Mail size={24} />
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
