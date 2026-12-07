import { motion } from 'framer-motion';
import { ArrowUpLeft } from 'lucide-react';
import type { ProjectItem } from '../data/siteContent';

export function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  const isDark = project.id === 'flowmind-ai-intake';
  const spanClass =
    project.layout === 'wide'
      ? 'md:col-span-7'
      : project.layout === 'tall'
      ? 'md:col-span-5'
      : 'md:col-span-6';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4 }}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`צפייה ב-Case Study של ${project.title}`}
      className={`${spanClass} group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] border border-[#A8CEE9]/40 bg-gradient-to-br ${project.accentBg} p-6 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`rounded-full px-3 py-1 font-latin text-[11px] font-semibold tracking-wider ${
              isDark ? 'bg-white/15 text-[#A8CEE9]' : 'bg-white/90 text-[#397DB8]'
            }`}
          >
            {project.category}
          </span>
          {project.isConcept && (
            <span
              className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                isDark
                  ? 'border border-white/25 text-white/80'
                  : 'border border-[#173B60]/15 bg-white/70 text-[#647487]'
              }`}
            >
              פרויקט קונספט
            </span>
          )}
        </div>

        <div className="mt-5 overflow-hidden rounded-2xl border border-white/40 bg-white/40">
          {project.image ? (
            <picture>
              {project.imageWebp && <source srcSet={project.imageWebp} type="image/webp" />}
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-64"
              />
            </picture>
          ) : (
            <div className="flex h-52 flex-col justify-between p-5 transition-transform duration-500 group-hover:scale-[1.02] sm:h-56">
              <div className="flex items-center justify-between">
                <span
                  className={`h-2.5 w-20 rounded-full ${
                    isDark ? 'bg-[#75C8C0]' : 'bg-[#397DB8]'
                  }`}
                />
                <span
                  className={`font-latin text-xs font-semibold ${
                    isDark ? 'text-white/70' : 'text-[#647487]'
                  }`}
                >
                  UI CONCEPT
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <div
                  className={`col-span-2 h-24 rounded-xl p-3 ${
                    isDark ? 'bg-white/10' : 'bg-white shadow-sm'
                  }`}
                >
                  <div className="h-2.5 w-2/3 rounded bg-[#397DB8]/65" />
                  <div className="mt-2 h-2 w-full rounded bg-[#A8CEE9]/45" />
                  <div className="mt-1.5 h-2 w-4/5 rounded bg-[#A8CEE9]/30" />
                </div>
                <div
                  className={`h-24 rounded-xl p-3 flex flex-col justify-between ${
                    isDark ? 'bg-[#75C8C0]/20' : 'bg-[#173B60]'
                  }`}
                >
                  <div className="h-2 w-8 rounded-full bg-[#75C8C0]" />
                  <div className="h-6 w-full rounded-md bg-white/15" />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6">
          <h3
            className={`font-latin text-xl font-extrabold sm:text-2xl ${
              isDark ? 'text-white' : 'text-[#173B60]'
            }`}
          >
            {project.title}
          </h3>
          <p
            className={`mt-1 text-sm font-semibold ${
              isDark ? 'text-[#75C8C0]' : 'text-[#397DB8]'
            }`}
          >
            {project.subtitle}
          </p>
          <p
            className={`mt-3 text-sm leading-relaxed ${
              isDark ? 'text-white/80' : 'text-[#647487]'
            }`}
          >
            {project.shortDescription}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-current/10 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`rounded-lg px-2.5 py-1 font-latin text-[11px] font-medium ${
                isDark ? 'bg-white/10 text-white/90' : 'bg-white/85 text-[#173B60]'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        <span
          className={`inline-flex items-center gap-1.5 text-sm font-bold ${
            isDark ? 'text-white' : 'text-[#173B60]'
          }`}
        >
          <span>לפתיחת Case Study</span>
          <ArrowUpLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.article>
  );
}
