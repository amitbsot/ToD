import { useState } from 'react';
import { motion } from 'framer-motion';
import { TOOLKIT_GROUPS } from '../data/siteContent';

export function Toolkit() {
  const [activeGroupId, setActiveGroupId] = useState(TOOLKIT_GROUPS[0].id);
  const currentGroup = TOOLKIT_GROUPS.find((g) => g.id === activeGroupId) ?? TOOLKIT_GROUPS[0];

  return (
    <section id="toolkit" className="py-20 sm:py-28 bg-[#EDF3F8]/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-latin text-xs font-bold tracking-[0.18em] text-[#397DB8]">
            MY TOOLKIT
          </span>
          <h2 className="mt-3 text-3xl font-black text-[#173B60] sm:text-4xl lg:text-5xl">
            הכלים משתנים. האפשרויות מתרחבות.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#647487] sm:text-lg">
            אני משתמש בשילוב של כלי עיצוב, פיתוח ובינה מלאכותית כדי לתכנן, ליצור ולפתח פתרונות
            דיגיטליים. הבחירה בכלים נעשית בהתאם לאופי הפרויקט ולתוצאה הרצויה.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2.5" role="tablist" aria-label="קבוצות כלים">
          {TOOLKIT_GROUPS.map((group) => {
            const active = group.id === activeGroupId;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveGroupId(group.id)}
                className={`rounded-2xl px-5 py-3 font-latin text-xs font-bold tracking-wider transition-all ${
                  active
                    ? 'bg-[#173B60] text-white shadow-soft'
                    : 'bg-white text-[#173B60] border border-[#A8CEE9]/50 hover:border-[#397DB8]'
                }`}
              >
                {group.title}
              </button>
            );
          })}
        </div>

        <p className="mt-6 text-sm font-medium text-[#647487]">{currentGroup.subtitle}</p>

        <motion.div
          key={currentGroup.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {currentGroup.tools.map((tool) => (
            <div
              key={tool.name}
              className="group rounded-2xl border border-[#A8CEE9]/40 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-[#397DB8] hover:shadow-soft"
            >
              <div className="flex items-center gap-3.5">
                <span
                  style={{ backgroundColor: `${currentGroup.accent}18`, color: currentGroup.accent }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-latin text-xs font-extrabold"
                >
                  {tool.badge}
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#173B60]">{tool.name}</h3>
                  <span className="font-latin text-[11px] font-medium text-[#647487]">
                    {tool.category}
                  </span>
                </div>
              </div>
              <p className="mt-3.5 text-sm leading-relaxed text-[#647487]">{tool.usage}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
