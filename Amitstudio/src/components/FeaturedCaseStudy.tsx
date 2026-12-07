import { motion } from 'framer-motion';
import { FEATURED_CASE_STUDY } from '../data/siteContent';

export function FeaturedCaseStudy() {
  return (
    <section className="py-20 sm:py-28 bg-[#173B60] text-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-latin text-xs font-bold tracking-[0.18em] text-[#75C8C0]">
              {FEATURED_CASE_STUDY.eyebrow}
            </span>
            <h2 className="mt-3 font-latin text-3xl font-black sm:text-5xl">
              {FEATURED_CASE_STUDY.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A8CEE9] sm:text-lg">
              {FEATURED_CASE_STUDY.tagline}
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-left">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-2xl bg-[#75C8C0] px-6 py-3.5 text-sm font-bold text-[#173B60] transition-all hover:bg-white"
            >
              רוצים תהליך דומה לפרויקט שלכם?
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 overflow-hidden rounded-[28px] border border-white/15 bg-white/5 p-2"
        >
          <picture>
            <source srcSet={FEATURED_CASE_STUDY.imageWebp} type="image/webp" />
            <img
              src={FEATURED_CASE_STUDY.image}
              alt="תצוגת פרויקט מוביל במחשב ומובייל"
              loading="lazy"
              className="max-h-[480px] w-full rounded-[22px] object-cover"
            />
          </picture>
        </motion.div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_CASE_STUDY.sections.map((sec) => (
            <div
              key={sec.label}
              className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm"
            >
              <div className="font-latin text-[11px] font-bold tracking-[0.15em] text-[#75C8C0]">
                {sec.label}
              </div>
              <h3 className="mt-1.5 text-lg font-bold text-white">{sec.hebrew}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">{sec.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
