import React from 'react';
import { motion } from 'motion/react';
import { Settings } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex flex-col md:flex-row items-end justify-between"
        >
          <div>
            <div className="text-[12px] uppercase tracking-[4px] text-cyan-400 font-bold mb-4">
              Expertise
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-[800] tracking-[-2px]">
              TOOLKIT
            </h2>
          </div>
          <div className="hidden md:block">
            <Settings className="text-white/10 w-24 h-24 rotate-180" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resumeData.skills.map((skillGroup, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-8 rounded-[2px]"
            >
              <h3 className="text-[11px] font-bold tracking-[2px] text-[#8892B0] uppercase mb-6 border-b border-white/5 pb-4">
                {skillGroup.group}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map(item => (
                  <span 
                    key={item} 
                    className="px-3 py-1.5 rounded-[2px] bg-white/5 text-[#F0F2F5] text-[13px] border border-white/5 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-400 transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
