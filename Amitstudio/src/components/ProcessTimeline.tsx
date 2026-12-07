import { useState } from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/siteContent';

export function ProcessTimeline() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-latin text-xs font-bold tracking-[0.18em] text-[#397DB8]">
            HOW I WORK
          </span>
          <h2 className="mt-3 text-3xl font-black text-[#173B60] sm:text-4xl lg:text-5xl">
            תהליך טוב מתחיל בשאלות הנכונות.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#647487] sm:text-lg">
            לפני שבוחרים עיצוב, פלטפורמה או טכנולוגיה, חשוב להבין מה רוצים להשיג. כל פרויקט עובר
            תהליך מסודר שמאפשר להתקדם בצורה ברורה, מדויקת ויעילה.
          </p>
        </div>

        <div className="mt-12">
          <div className="relative mb-8 hidden h-1.5 rounded-full bg-[#EDF3F8] lg:block">
            <motion.div
              className="h-full rounded-full bg-gradient-to-l from-[#397DB8] to-[#75C8C0]"
              animate={{ width: `${((activeStep + 1) / PROCESS_STEPS.length) * 100}%` }}
              transition={{ duration: 0.35 }}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={`text-right rounded-3xl border p-6 transition-all duration-300 ${
                    isActive
                      ? 'border-[#397DB8] bg-[#EDF3F8]/70 shadow-soft -translate-y-1'
                      : 'border-[#EDF3F8] bg-[#F7F9FC] hover:border-[#A8CEE9]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-latin text-3xl font-black text-[#397DB8]/35">
                      {step.number}
                    </span>
                    <span className="font-latin text-[11px] font-bold tracking-wider text-[#173B60]">
                      {step.enTitle}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#173B60]">{step.title}</h3>
                  <ul className="mt-4 space-y-2">
                    {step.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-[#647487]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#75C8C0]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
