import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, ChevronRight, Zap } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-[12px] uppercase tracking-[4px] text-cyan-400 font-bold mb-4">
            Timeline
          </div>
          <h2 className="font-display text-5xl md:text-6xl font-[800] tracking-[-2px]">
            EXPERIENCE
          </h2>
        </motion.div>

        <div className="space-y-12">
          {resumeData.experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.2 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="hidden md:block absolute left-[-32px] top-6 w-16 h-px bg-white/10" />
              <div className="md:hidden absolute left-[15px] top-8 bottom-0 w-px bg-white/10" />
              <div className="md:hidden absolute left-[11px] top-8 w-2 h-2 rounded-full bg-cyan-400 ring-4 ring-[#030305]" />
              
              <div className="glass-panel p-8 rounded-[2px] group hover:border-cyan-400/30 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-[800] text-white tracking-[-1px] mb-2">{exp.role}</h3>
                    <div className="flex items-center text-cyan-400 font-bold text-[14px] uppercase tracking-[1px]">
                      <Briefcase size={16} className="mr-2" />
                      {exp.company}
                    </div>
                  </div>
                  
                  <div className="flex flex-col text-[13px] text-[#8892B0] space-y-2 mt-4 md:mt-0 text-left md:text-right uppercase tracking-[1px]">
                    <span className="flex items-center md:justify-end">
                      <Calendar size={14} className="mr-2" />
                      {exp.dates}
                    </span>
                    <span className="flex items-center md:justify-end">
                      <MapPin size={14} className="mr-2" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="space-y-4">
                  {exp.bullets.map((bullet, j) => {
                    const hasMetric = bullet.includes('performance') || bullet.match(/\d+/);
                    return (
                      <li key={j} className="flex items-start text-[#F0F2F5] text-[15px] md:text-[16px] leading-[1.6]">
                        {hasMetric ? (
                           <Zap size={16} className="mr-4 mt-1 flex-shrink-0 text-cyan-400" />
                        ) : (
                           <ChevronRight size={16} className="mr-4 mt-1 flex-shrink-0 text-cyan-400/50" />
                        )}
                        <span>
                          {bullet}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
