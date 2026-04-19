import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award } from 'lucide-react';
import resumeData from '../data/resume.json';

export const EducationAndExtra: React.FC = () => {
  return (
    <section id="education" className="py-24 relative bg-black/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Education */}
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="text-[12px] uppercase tracking-[4px] text-cyan-400 font-bold mb-4">
                Academic
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-[800] tracking-[-2px]">
                EDUCATION
              </h2>
            </motion.div>

            <div className="space-y-8">
              {resumeData.education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="pl-6 border-l w-full border-white/10 hover:border-cyan-400 transition-colors"
                >
                  <h3 className="text-xl font-[800] text-white mb-2">{edu.degree}</h3>
                  <div className="text-[#8892B0] font-bold text-[14px] uppercase tracking-[1px] mb-2">{edu.institution}</div>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-sm text-[#8892B0] gap-3">
                    <span className="font-bold">{edu.dates}</span>
                    <span className="bg-white/5 border border-white/10 px-2 py-1 flex items-center justify-center rounded-[2px] text-cyan-400 font-bold tracking-[1px] text-[11px] w-fit">{edu.details}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Extra / Strengths */}
          <div>
             <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="text-[12px] uppercase tracking-[4px] text-cyan-400 font-bold mb-4">
                Details
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-[800] tracking-[-2px]">
                INFO
              </h2>
            </motion.div>
            
            <div className="space-y-4">
              {resumeData.extra.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="glass-panel p-6 rounded-[2px] border-l-[3px] border-l-cyan-400"
                >
                  <p className="text-[#F0F2F5] leading-[1.6] text-[15px]">
                    {item}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
