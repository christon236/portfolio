import React from 'react';
import { ArrowRight, Lock, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import type { ProjectItem } from '../../types/portfolio';
import { Button } from './Button';

interface ProjectCardProps {
  project: ProjectItem;
  index?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index = 0 }) => {
  const caseStudyHref = `#/project/${project.id}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="flex flex-col sm:flex-row xl:flex-col gap-5 p-4 sm:p-5 rounded-2xl bg-[#090C0F]/90 border border-white/[0.08] hover:border-[#EF3F3F]/35 hover:shadow-[0_8px_30px_rgba(239,63,63,0.12)] transition-all duration-200 group"
    >
      {/* Left: project image (real screenshot or a labelled illustration) */}
      <a
        href={caseStudyHref}
        className="w-full sm:w-[42%] xl:w-full shrink-0 self-start rounded-xl overflow-hidden border border-white/[0.08] bg-[#07090B] relative aspect-[16/10] flex items-center justify-center"
        aria-label={`Open ${project.title}`}
      >
        {project.image && (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            width={1600}
            height={1000}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300 ease-out"
            loading="lazy"
          />
        )}
        {project.imageNote && (
          <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-sm border border-white/10 text-[10px] font-medium text-slate-300">
            {project.imageNote}
          </span>
        )}
      </a>

      {/* Right: details */}
      <div className="flex flex-col justify-between flex-1 min-w-0">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded-md bg-[#EF3F3F]/10 border border-[#EF3F3F]/25 text-[10px] font-semibold uppercase tracking-wider text-[#FF6B6B]">
              {project.badge}
            </span>
            {project.isPrivate && (
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#A7ADB5]">
                <Lock className="w-3 h-3" /> Private client code
              </span>
            )}
          </div>

          <h3 className="text-base lg:text-[17px] font-bold text-white tracking-tight leading-snug mb-2 font-sans">
            {project.title}
          </h3>

          <p className="text-xs sm:text-[13px] text-[#A7ADB5] leading-relaxed mb-3 font-sans">
            {project.description}
          </p>

          <ul className="flex flex-col gap-1.5 mb-3.5">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-2 text-xs text-slate-300 leading-snug">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0 mt-px" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11px] font-medium text-slate-300 font-sans"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Only links that really exist are shown */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          {project.caseStudy && (
            <Button
              href={caseStudyHref}
              variant="primary"
              size="sm"
              icon={<ArrowRight className="w-3.5 h-3.5" />}
              iconPosition="right"
              className="text-xs font-semibold px-4 py-2 rounded-lg"
            >
              Read Case Study
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
};
