import React from 'react';
import { Rocket, Mail, Download } from 'lucide-react';
import { BrandIcon } from '../ui/BrandIcon';
import { motion } from 'framer-motion';
import { heroData, profile } from '../../data/portfolioData';
import { Button } from '../ui/Button';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-4 pb-8 md:pt-8 md:pb-12 overflow-hidden flex items-center min-h-[460px] lg:min-h-[500px]">
      {/* Cinematic Ambient Red Lighting Atmosphere */}
      <div className="hero-ambient-glow" />
      <div className="hero-ambient-glow-left" />

      {/* Subtle red underglow reflection line */}
      <div className="absolute bottom-6 right-0 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#EF3F3F]/30 to-transparent pointer-events-none blur-xs" />

      <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-0 relative z-10">
        {/* Left Column: Bio, Heading & Action Controls */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="w-full lg:w-[50%] xl:w-[48%] flex flex-col items-start z-20 lg:pr-4"
        >
          {/* Availability badge: the first thing a recruiter needs to know */}
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/25 text-[#22C55E] font-medium text-xs">
            <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
            <span>{profile.availability}</span>
          </div>

          {/* Developer Monospace Tag */}
          <div className="inline-flex items-center gap-1.5 mb-2.5 text-xs md:text-sm lg:text-[15px] font-mono font-medium text-[#EF3F3F] tracking-wide">
            {heroData.developerTag}
          </div>
 
          {/* Hero Name */}
          <h1 className="whitespace-nowrap text-[clamp(30px,9.6vw,72px)] lg:text-[clamp(44px,4.8vw,72px)] font-extrabold tracking-[-0.025em] text-white leading-[1] mb-3 font-sans">
            {heroData.name}
          </h1>

          {/* Role / Subtitle */}
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-[25px] font-semibold text-slate-100 tracking-tight leading-snug mb-2 font-sans">
            {heroData.role}
          </h2>

          {/* Core stack */}
          <p className="text-xs md:text-sm font-mono text-slate-300 tracking-wide mb-3.5">
            {heroData.stackLine}
          </p>

          {/* Description */}
          <p className="text-sm md:text-base text-[#A7ADB5] leading-relaxed max-w-[490px] mb-7 font-sans">
            {heroData.description}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 mb-7 w-full sm:w-auto">
            <Button
              href="#projects"
              variant="primary"
              size="md"
              icon={<Rocket className="w-4 h-4 text-white" />}
              className="w-full sm:w-auto px-6 py-2.5 text-sm font-semibold rounded-xl"
            >
              View My Projects
            </Button>

            <Button
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              variant="secondary"
              size="md"
              icon={<Download className="w-4 h-4 text-slate-300" />}
              className="w-full sm:w-auto px-6 py-2.5 text-sm font-medium rounded-xl"
            >
              Download Resume
            </Button>
          </div>

          {/* Social Links Row */}
          <div className="flex items-center gap-3 text-xs md:text-sm text-[#A7ADB5]">
            {heroData.socials.map((social, i) => (
              <React.Fragment key={social.label}>
                {i > 0 && <span className="text-white/20 select-none">|</span>}
                <a
                  href={social.href}
                  target={social.icon === 'mail' ? undefined : '_blank'}
                  rel={social.icon === 'mail' ? undefined : 'noopener noreferrer'}
                  className="flex items-center gap-1.5 hover:text-white transition-colors duration-200 group"
                >
                  {social.icon === 'mail' ? (
                    <Mail className="w-4 h-4 group-hover:text-[#EF3F3F]" />
                  ) : (
                    <BrandIcon name={social.icon} className="w-4 h-4" />
                  )}
                  <span>{social.label}</span>
                </a>
              </React.Fragment>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Seamless Cinematic Workstation Environment */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          className="w-full lg:w-[52%] xl:w-[54%] relative flex justify-end items-center z-10 -mt-4 lg:mt-0 lg:-ml-6"
        >
          {/* Subtle ambient desk underglow */}
          <div className="absolute inset-0 bg-radial from-[#EF3F3F]/12 via-transparent to-transparent blur-2xl pointer-events-none" />

          <div className="relative w-full overflow-hidden hero-workstation-blend">
            <img
              src="/images/hero_workstation.webp"
                width={1376}
                height={768}
              alt="Developer workstation"
              className="w-full h-auto object-cover select-none pointer-events-none"
              loading="eager"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
