import { motion } from 'framer-motion';
import { CAREER_JOURNEY } from '../data/siteContent';

export function CareerTimeline() {
  return (
    <section className="py-20 sm:py-24 bg-[#F7F9FC]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-latin text-xs font-bold tracking-[0.18em] text-[#397DB8]">
            PROFESSIONAL JOURNEY
          </span>
          <h2 className="mt-3 text-3xl font-black text-[#173B60] sm:text-4xl">
            הדרך שלי בעולם הטכנולוגיה.
          </h2>
        </div>

        <div className="relative mt-12 border-r-2 border-[#A8CEE9]/70 pr-6 sm:pr-10 space-y-8">
          {CAREER_JOURNEY.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4 }}
              className="relative rounded-2xl border border-[#EDF3F8] bg-white p-6 shadow-sm"
            >
              <span className="absolute -right-[33px] sm:-right-[49px] top-7 h-4 w-4 rounded-full border-4 border-[#F7F9FC] bg-[#397DB8]" />
              <span className="inline-block rounded-full bg-[#EDF3F8] px-3 py-1 text-xs font-bold text-[#397DB8]">
                {item.periodLabel}
              </span>
              <h3 className="mt-3 text-xl font-bold text-[#173B60]">{item.title}</h3>
              <div className="mt-1 text-sm font-medium text-[#397DB8]">{item.subtitle}</div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#647487]">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
