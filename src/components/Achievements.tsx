import React from 'react';
import { motion } from 'motion/react';
import { Trophy, ArrowUpRight } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Achievements: React.FC = () => {
  if (!resumeData.achievements || resumeData.achievements.length === 0) return null;

  return (
    <section className="py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resumeData.achievements.map((achieve, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-8 md:p-10 flex flex-col justify-center border border-white/[0.08] rounded-[24px] group hover:border-cyan-400/30 transition-colors"
            >
              <div className="flex justify-between items-start mb-4">
                <Trophy className="text-cyan-400 w-8 h-8 md:w-10 md:h-10" />
                <ArrowUpRight className="text-[#8892B0] group-hover:text-cyan-400 transition-colors" size={24} />
              </div>
              <h3 className="text-3xl md:text-[42px] font-[800] text-white leading-tight mb-2">
                {achieve.title}
              </h3>
              <p className="text-[12px] uppercase tracking-[1px] text-[#8892B0] leading-relaxed mt-2">
                {achieve.context}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
