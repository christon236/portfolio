import React from 'react';
import { Code2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { skillsData, skillGroups } from '../../data/portfolioData';
import { GlassPanel } from '../ui/GlassPanel';
import { SectionHeader } from '../ui/SectionHeader';
import { TechChip } from '../ui/TechChip';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="relative scroll-mt-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <GlassPanel className="p-6 md:p-8">
          <SectionHeader icon={<Code2 className="w-5 h-5" />} title="TECHNICAL SKILLS" />

          {/* Grouped by area so a recruiter can match against a job description at a glance */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {skillGroups.map((group) => {
              const skills = skillsData.filter((s) => s.category === group.id);
              return (
                <div
                  key={group.id}
                  className="p-4 rounded-2xl bg-[#090C0F]/70 border border-white/[0.06] flex flex-col gap-3"
                >
                  <h3 className="text-xs font-semibold tracking-widest uppercase text-[#EF3F3F] font-mono">
                    {group.label}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                      <TechChip key={skill.name} name={skill.name} iconKey={skill.iconKey} index={index} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </GlassPanel>
      </motion.div>
    </section>
  );
};
