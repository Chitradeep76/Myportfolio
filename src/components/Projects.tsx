import React from 'react';
import { motion } from 'motion/react';
import { Layers, CheckCircle2 } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 relative bg-blue-900/5">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-[12px] uppercase tracking-[4px] text-cyan-400 font-bold mb-4">
            Highlights
          </div>
          <h2 className="font-display text-5xl md:text-6xl font-[800] tracking-[-2px]">
            PROJECTS
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {resumeData.projects.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-panel p-8 rounded-[2px] group hover:border-cyan-400/30 transition-colors"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-[2px] border border-cyan-400/20 bg-cyan-400/5 flex items-center justify-center">
                  <Layers className="text-cyan-400 group-hover:scale-110 transition-transform" />
                </div>
              </div>
              
              <h3 className="text-2xl font-[800] text-white mb-4 tracking-[-1px]">{proj.title}</h3>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {proj.stack.map(tech => (
                  <span key={tech} className="px-3 py-1 bg-white/5 border border-white/5 text-[11px] uppercase tracking-[1px] font-bold text-cyan-400 rounded-[2px]">
                    {tech}
                  </span>
                ))}
              </div>
              
              <ul className="space-y-4">
                {proj.bullets.map((bullet, j) => (
                  <li key={j} className="flex items-start text-[#F0F2F5] leading-[1.6]">
                    <CheckCircle2 size={16} className="mr-4 flex-shrink-0 text-cyan-400/50 mt-1" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
