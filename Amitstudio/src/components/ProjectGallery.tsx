import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/siteContent';
import { ProjectCard } from './ProjectCard';
import { CaseStudy } from './CaseStudy';

export function ProjectGallery() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('הכול');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered =
    activeCategory === 'הכול'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="font-latin text-xs font-bold tracking-[0.18em] text-[#397DB8]">
              SELECTED WORK
            </span>
            <h2 className="mt-3 text-3xl font-black text-[#173B60] sm:text-4xl lg:text-5xl">
              רעיונות שהפכו לחוויות דיגיטליות.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#647487] sm:text-lg">
              מאחורי כל פרויקט יש מטרה, צורך ואתגר אחר. התהליך מתחיל בהבנת הרעיון וממשיך בתכנון,
              עיצוב ופיתוח עד ליצירת פתרון שעובד.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-xl bg-[#EDF3F8] px-4 py-2 text-xs font-medium text-[#173B60]">
            <Sparkles className="h-4 w-4 text-[#397DB8]" />
            <span>הפרויקטים להלן הינם Concept Projects הממחישים גישה, חשיבה וביצוע</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="סינון קטגוריות פרויקטים">
          {PROJECT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  active
                    ? 'bg-[#173B60] text-white shadow-soft'
                    : 'bg-[#F7F9FC] text-[#647487] hover:bg-[#EDF3F8] hover:text-[#173B60]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <CaseStudy project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
