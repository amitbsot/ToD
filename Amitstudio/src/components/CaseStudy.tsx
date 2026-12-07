import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { ProjectItem } from '../data/siteContent';

export function CaseStudy({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const sections = project
    ? [
        { en: '01 · OVERVIEW', he: 'סקירה כללית', body: project.caseStudy.overview },
        { en: '02 · THE CHALLENGE', he: 'האתגר', body: project.caseStudy.challenge },
        { en: '03 · THE CONCEPT', he: 'הקונספט', body: project.caseStudy.concept },
        { en: '04 · DESIGN DIRECTION', he: 'כיוון עיצובי', body: project.caseStudy.designDirection },
        { en: '05 · DEVELOPMENT', he: 'פיתוח ומימוש', body: project.caseStudy.development },
        { en: '06 · FINAL EXPERIENCE', he: 'החוויה הסופית', body: project.caseStudy.finalExperience },
      ]
    : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#173B60]/55 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] bg-white p-6 sm:p-9 shadow-elevated"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#EDF3F8] pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-latin text-xs font-bold tracking-wider text-[#397DB8]">
                    {project.category}
                  </span>
                  {project.isConcept && (
                    <span className="rounded-full bg-[#EDF3F8] px-3 py-0.5 text-xs font-medium text-[#173B60]">
                      Concept Project
                    </span>
                  )}
                </div>
                <h3
                  id="case-study-title"
                  className="mt-2 font-latin text-2xl font-black text-[#173B60] sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[#647487]">{project.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="סגירת חלון"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF3F8] text-[#173B60] hover:bg-[#A8CEE9]/50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {project.image && (
              <picture>
                {project.imageWebp && <source srcSet={project.imageWebp} type="image/webp" />}
                <img
                  src={project.image}
                  alt={project.title}
                  className="mt-6 h-60 w-full rounded-2xl object-cover"
                />
              </picture>
            )}

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {sections.map((sec) => (
                <div key={sec.en} className="rounded-2xl bg-[#F7F9FC] p-4 border border-[#EDF3F8]">
                  <div className="font-latin text-[11px] font-bold tracking-wider text-[#397DB8]">
                    {sec.en}
                  </div>
                  <div className="mt-1 text-base font-bold text-[#173B60]">{sec.he}</div>
                  <p className="mt-2 text-sm leading-relaxed text-[#647487]">{sec.body}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
