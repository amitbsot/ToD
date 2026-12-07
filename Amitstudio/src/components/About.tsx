import { motion } from 'framer-motion';
import { ABOUT_CONTENT } from '../data/siteContent';

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="overflow-hidden rounded-[28px] border border-[#EDF3F8] bg-[#EDF3F8] p-2 shadow-soft">
              <picture>
                <source srcSet={ABOUT_CONTENT.portraitImageWebp} type="image/webp" />
                <img
                  src={ABOUT_CONTENT.portraitImage}
                  alt="עמית בן שבת — תמונת פרופיל אישית"
                  loading="lazy"
                  className="aspect-[3/4] w-full rounded-[22px] object-cover"
                />
              </picture>
            </div>

            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-7 overflow-hidden rounded-2xl border border-[#EDF3F8] shadow-sm">
                <picture>
                  <source srcSet={ABOUT_CONTENT.workspaceImageWebp} type="image/webp" />
                  <img
                    src={ABOUT_CONTENT.workspaceImage}
                    alt="סביבת העבודה של עמית בן שבת"
                    loading="lazy"
                    className="h-36 w-full object-cover"
                  />
                </picture>
              </div>
              <div className="col-span-5 rounded-2xl bg-[#EDF3F8] p-4">
                <div className="font-latin text-[11px] font-bold tracking-wider text-[#397DB8]">
                  MINDSET
                </div>
                <div className="mt-1 text-sm font-bold leading-snug text-[#173B60]">
                  חשיבה לפני ביצוע. פתרונות לפני טכנולוגיה.
                </div>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-7 lg:pr-6">
            <span className="font-latin text-xs font-bold tracking-[0.18em] text-[#397DB8]">
              {ABOUT_CONTENT.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-black leading-tight text-[#173B60] sm:text-4xl lg:text-5xl">
              {ABOUT_CONTENT.title}
            </h2>

            <div className="mt-7 space-y-4 text-base leading-relaxed text-[#1C2B3A]/85 sm:text-lg">
              {ABOUT_CONTENT.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-8 rounded-2xl border-r-4 border-[#75C8C0] bg-[#F7F9FC] p-5 text-lg font-bold text-[#173B60]">
              “{ABOUT_CONTENT.closingQuote}”
            </blockquote>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {ABOUT_CONTENT.focusBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-xl border border-[#A8CEE9]/60 bg-[#F7F9FC] px-4 py-2 text-sm font-semibold text-[#173B60]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
