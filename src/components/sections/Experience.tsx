import React from 'react';
import { Briefcase, GraduationCap, Award, MapPin, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { timelineData, educationData, certifications, personalDetails } from '../../data/portfolioData';
import { GlassPanel } from '../ui/GlassPanel';
import { SectionHeader } from '../ui/SectionHeader';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative scroll-mt-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <GlassPanel className="p-6 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Professional Experience timeline */}
            <div className="lg:col-span-8">
              <SectionHeader icon={<Briefcase className="w-5 h-5" />} title="PROFESSIONAL EXPERIENCE" />

              <ol className="relative border-l-2 border-[#EF3F3F]/40 ml-2 flex flex-col gap-7">
                {timelineData.map((item, index) => (
                  <motion.li
                    key={item.period}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="relative pl-6"
                  >
                    <span className="absolute -left-[8px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#EF3F3F] ring-4 ring-[#EF3F3F]/20" />

                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4 gap-y-1 mb-1">
                      <h3 className="text-[15px] md:text-base font-bold text-white font-sans leading-snug">
                        {item.title}
                      </h3>
                      <span className="text-xs font-semibold text-[#EF3F3F] font-mono tracking-tight whitespace-nowrap">
                        {item.period}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs md:text-[13px] text-slate-300 mb-2.5">
                      <span className="font-medium">{item.company}</span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1 text-[#A7ADB5]">
                          <MapPin className="w-3 h-3" />
                          {item.location}
                        </span>
                      )}
                    </div>

                    <ul className="flex flex-col gap-1.5">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2 text-xs md:text-[13px] text-[#A7ADB5] leading-relaxed">
                          <span className="mt-[7px] w-1 h-1 rounded-full bg-[#EF3F3F]/70 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.li>
                ))}
              </ol>
            </div>

            {/* Right: Education, certifications, availability */}
            <div className="lg:col-span-4 flex flex-col gap-5">
              <div className="p-5 rounded-2xl bg-[#090C0F]/80 border border-white/[0.08]">
                <div className="flex items-center gap-2.5 mb-3 text-[#EF3F3F]">
                  <GraduationCap className="w-5 h-5" />
                  <h3 className="text-sm font-bold tracking-wider uppercase text-white">Education</h3>
                </div>
                <p className="text-sm font-semibold text-white leading-snug mb-1">{educationData.title}</p>
                <p className="text-xs text-[#A7ADB5]">
                  {educationData.institution}, {educationData.location}
                </p>
                <p className="text-xs font-mono text-[#EF3F3F] mt-1.5">{educationData.period}</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#090C0F]/80 border border-white/[0.08]">
                <div className="flex items-center gap-2.5 mb-3 text-[#EF3F3F]">
                  <Award className="w-5 h-5" />
                  <h3 className="text-sm font-bold tracking-wider uppercase text-white">Certifications</h3>
                </div>
                <ul className="flex flex-col gap-2">
                  {certifications.map((cert) => (
                    <li key={`${cert.issuer}-${cert.name}`} className="flex items-center justify-between gap-3 text-xs">
                      <span className="inline-flex items-center gap-2 text-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
                        {cert.name}
                      </span>
                      <span className="text-[#A7ADB5]">{cert.issuer}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-[#22C55E]/[0.04] border border-[#22C55E]/20">
                <ul className="flex flex-col gap-2.5">
                  {personalDetails.map((d) => (
                    <li key={d.label} className="flex flex-col">
                      <span className="text-[11px] uppercase tracking-wider text-[#A7ADB5]">{d.label}</span>
                      <span className="text-sm font-semibold text-white">{d.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </GlassPanel>
      </motion.div>
    </section>
  );
};
