import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Target,
  Wrench,
  Layers,
  TrendingUp,
  UserCog,
  CheckCircle2,
  Mail,
  Lock,
  Download,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { projectsData, profile } from '../data/portfolioData';
import { GlassPanel } from '../components/ui/GlassPanel';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';
import { BrandIcon } from '../components/ui/BrandIcon';

interface CaseStudyPageProps {
  projectId: string;
  onNavigateHome: (sectionId?: string) => void;
}

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({ projectId, onNavigateHome }) => {
  const project = projectsData.find((p) => p.id === projectId);
  const study = project?.caseStudy;

  if (!project || !study) {
    return (
      <GlassPanel className="p-8 my-10 text-center">
        <p className="text-white font-semibold mb-4">That case study could not be found.</p>
        <Button onClick={() => onNavigateHome('projects')} variant="primary" size="md">
          Back to projects
        </Button>
      </GlassPanel>
    );
  }

  const otherStudies = projectsData.filter((p) => p.caseStudy && p.id !== project.id);

  return (
    <div className="flex flex-col gap-6 md:gap-8 pb-12 pt-10 md:pt-12">
      <button
        type="button"
        onClick={() => onNavigateHome('projects')}
        className="self-start inline-flex items-center gap-2 text-sm text-[#A7ADB5] hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> All projects
      </button>

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative"
      >
        <div className="hero-ambient-glow" />
        <div className="relative z-10 flex flex-col gap-4 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-2.5 py-1 rounded-md bg-[#EF3F3F]/10 border border-[#EF3F3F]/25 text-[11px] font-semibold uppercase tracking-wider text-[#FF6B6B]">
              Case Study · {project.badge}
            </span>
            {project.isPrivate && (
              <span className="inline-flex items-center gap-1 text-xs text-[#A7ADB5]">
                <Lock className="w-3.5 h-3.5" /> Private client project. Source code is not public
              </span>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            {project.title}
          </h1>
          <p className="text-sm md:text-base text-[#A7ADB5] leading-relaxed">{study.overview}</p>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
          {project.repos && project.repos.length > 0 && (
            <div className="flex flex-wrap gap-3 pt-1">
              {project.repos?.map((repo) => (
                <Button
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  variant="secondary"
                  size="md"
                  icon={<BrandIcon name="github" className="w-4 h-4" />}
                >
                  {repo.label}
                </Button>
              ))}
            </div>
          )}
        </div>

        {project.image && (
          <figure className="relative z-10 mt-6 rounded-2xl overflow-hidden border border-white/[0.08] bg-[#07090B]">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              width={1600}
              height={1000}
              className="w-full h-auto"
            />
            {project.imageNote && (
              <figcaption className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-sm border border-white/10 text-xs font-medium text-slate-300">
                {project.imageNote}: based on the real features, not a screenshot
              </figcaption>
            )}
          </figure>
        )}
      </motion.header>

      {/* Problem / Solution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div {...fadeUp}>
          <GlassPanel className="h-full">
            <SectionHeader icon={<Target className="w-5 h-5" />} title="THE PROBLEM" className="mb-4" />
            <p className="text-sm text-[#A7ADB5] leading-relaxed">{study.problem}</p>
          </GlassPanel>
        </motion.div>
        <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
          <GlassPanel className="h-full">
            <SectionHeader icon={<Wrench className="w-5 h-5" />} title="WHAT I BUILT" className="mb-4" />
            <p className="text-sm text-[#A7ADB5] leading-relaxed">{study.solution}</p>
          </GlassPanel>
        </motion.div>
      </div>

      {/* How it works */}
      {study.flow && (
        <motion.div {...fadeUp}>
          <GlassPanel>
            <SectionHeader icon={<Layers className="w-5 h-5" />} title="HOW IT WORKS" className="mb-5" />
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {study.flow.map((step, i) => (
                <li
                  key={step.label}
                  className="relative p-4 rounded-xl bg-[#090C0F]/90 border border-white/[0.08] flex flex-col gap-1.5"
                >
                  <span className="text-[11px] font-mono text-[#EF3F3F]">STEP {i + 1}</span>
                  <span className="text-sm font-bold text-white">{step.label}</span>
                  <span className="text-xs text-[#A7ADB5] leading-relaxed">{step.detail}</span>
                  {i < study.flow!.length - 1 && (
                    <ArrowRight className="hidden lg:block absolute -right-[14px] top-1/2 -translate-y-1/2 w-4 h-4 text-[#EF3F3F]/70 z-10" />
                  )}
                </li>
              ))}
            </ol>
          </GlassPanel>
        </motion.div>
      )}

      {/* Features + Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <motion.div {...fadeUp} className="lg:col-span-7">
          <GlassPanel className="h-full">
            <SectionHeader icon={<CheckCircle2 className="w-5 h-5" />} title="KEY FEATURES" className="mb-4" />
            <ul className="flex flex-col gap-2.5">
              {study.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </GlassPanel>
        </motion.div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
            <GlassPanel className="border-[#22C55E]/20">
              <SectionHeader icon={<TrendingUp className="w-5 h-5" />} title="RESULTS" className="mb-4" />
              <ul className="flex flex-col gap-2.5">
                {study.results.map((r) => (
                  <li key={r} className="flex gap-2.5 text-sm font-medium text-white leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#22C55E] shrink-0" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </GlassPanel>
          </motion.div>
          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.15 }}>
            <GlassPanel>
              <SectionHeader icon={<UserCog className="w-5 h-5" />} title="MY ROLE" className="mb-4" />
              <p className="text-sm text-[#A7ADB5] leading-relaxed">{study.role}</p>
            </GlassPanel>
          </motion.div>
        </div>
      </div>

      {/* Screenshots (added once available) */}
      {study.screenshots && study.screenshots.length > 0 && (
        <motion.div {...fadeUp}>
          <GlassPanel>
            <SectionHeader icon={<Layers className="w-5 h-5" />} title="SCREENSHOTS" className="mb-5" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {study.screenshots.map((shot) => (
                <figure key={shot.src} className="rounded-xl overflow-hidden border border-white/[0.08] bg-[#07090B]">
                  <img src={shot.src} alt={shot.caption} loading="lazy" className="w-full h-auto" />
                  <figcaption className="px-3 py-2 text-xs text-[#A7ADB5]">{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </GlassPanel>
        </motion.div>
      )}

      {/* CTA */}
      <motion.div {...fadeUp}>
        <GlassPanel className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-red-500/25 shadow-[0_0_30px_rgba(239,63,63,0.12)]">
          <div>
            <h2 className="text-lg font-extrabold text-white mb-1">Hiring a Python Django developer?</h2>
            <p className="text-sm text-[#A7ADB5]">{profile.availability}. I’m happy to walk you through this project.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              href={`mailto:${profile.email}?subject=Python%20Django%20Developer%20opportunity`}
              variant="primary"
              size="md"
              icon={<Mail className="w-4 h-4" />}
            >
              Contact Me
            </Button>
            <Button
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              variant="secondary"
              size="md"
              icon={<Download className="w-4 h-4 text-slate-300" />}
            >
              Download Resume
            </Button>
          </div>
        </GlassPanel>
      </motion.div>

      {otherStudies.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 text-sm text-[#A7ADB5]">
          <span>Next case study:</span>
          {otherStudies.map((p) => (
            <a key={p.id} href={`#/project/${p.id}`} className="text-[#EF3F3F] hover:text-[#FF4A4A] font-medium">
              {p.title} →
            </a>
          ))}
        </div>
      )}
    </div>
  );
};
