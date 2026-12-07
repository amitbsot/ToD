import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpLeft, Sparkles, Layers, Cpu, Globe } from 'lucide-react';
import { HERO_CONTENT } from '../data/siteContent';

const CARD_ICONS = [Globe, Layers, Cpu];

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageParallax = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 28]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 studio-grid-bg"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-[#A8CEE9]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-[340px] w-[340px] rounded-full bg-[#75C8C0]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#A8CEE9]/70 bg-white/90 px-4 py-1.5 shadow-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#397DB8]" />
              <span className="font-latin text-[11px] font-semibold tracking-[0.14em] text-[#173B60]">
                {HERO_CONTENT.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-6 text-4xl font-black leading-[1.08] tracking-tight text-[#173B60] sm:text-5xl lg:text-[64px]"
            >
              {HERO_CONTENT.titleLine1}
              <span className="block bg-gradient-to-l from-[#397DB8] to-[#173B60] bg-clip-text text-transparent">
                {HERO_CONTENT.titleLine2}
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 space-y-3"
            >
              <p className="text-lg font-bold text-[#1C2B3A] sm:text-xl">
                {HERO_CONTENT.subtitleIntro}
              </p>
              <p className="max-w-xl text-base leading-relaxed text-[#1C2B3A]/85 sm:text-lg">
                {HERO_CONTENT.subtitleBody}
              </p>
              <p className="max-w-xl text-sm leading-relaxed text-[#647487] sm:text-base">
                {HERO_CONTENT.supportingText}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#173B60] px-7 py-4 text-base font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-[#397DB8] hover:shadow-elevated"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowUpLeft className="h-5 w-5" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#173B60]/20 bg-white px-7 py-4 text-base font-semibold text-[#173B60] transition-all hover:border-[#397DB8] hover:bg-[#EDF3F8]"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-8 inline-flex items-center gap-2 rounded-xl border border-[#A8CEE9]/50 bg-white/85 px-4 py-2 font-latin text-xs font-semibold tracking-[0.16em] text-[#647487]"
              dir="ltr"
            >
              {HERO_CONTENT.processPill.map((step, i) => (
                <span key={step} className="inline-flex items-center gap-2">
                  <span className={i === 2 ? 'text-[#397DB8]' : 'text-[#173B60]'}>{step}</span>
                  {i < HERO_CONTENT.processPill.length - 1 && (
                    <span className="text-[#75C8C0]">→</span>
                  )}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            style={{ y: imageParallax }}
            className="relative lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-[#EDF3F8] p-2 shadow-elevated">
              <div className="relative aspect-[16/11] overflow-hidden rounded-[22px] bg-[#DCE7F2]">
                <picture>
                  <source srcSet={HERO_CONTENT.heroImageWebp} type="image/webp" />
                  <img
                    src={HERO_CONTENT.heroImage}
                    alt="עמית בן שבת — מייסד ומוביל פתרונות דיגיטליים"
                    className="h-full w-full object-cover object-center"
                  />
                </picture>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#173B60]/20 via-transparent to-transparent" />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:mt-0">
              {HERO_CONTENT.floatingCards.map((card, idx) => {
                const Icon = CARD_ICONS[idx];
                const positionClasses = [
                  'lg:absolute lg:-top-5 lg:-right-6',
                  'lg:absolute lg:bottom-8 lg:-right-8',
                  'lg:absolute lg:-bottom-6 lg:left-6',
                ][idx];
                return (
                  <motion.div
                    key={card.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.35 + idx * 0.1 }}
                    whileHover={{ y: -4 }}
                    className={`${positionClasses} glass-panel flex items-center gap-3 rounded-2xl px-4 py-3 shadow-glass`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF3F8] text-[#397DB8]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="font-latin text-[11px] font-bold tracking-[0.1em] text-[#173B60]">
                        {card.label}
                      </div>
                      <div className="text-xs text-[#647487]">{card.sub}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
