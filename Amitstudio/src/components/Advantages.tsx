import { motion } from 'framer-motion';
import { ADVANTAGES } from '../data/siteContent';

export function Advantages() {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-latin text-xs font-bold tracking-[0.18em] text-[#397DB8]">
            WHY WORK WITH ME
          </span>
          <h2 className="mt-3 text-3xl font-black text-[#173B60] sm:text-4xl lg:text-5xl">
            לא רק לבנות. להבין מה נכון לבנות.
          </h2>
        </div>

        <div className="mt-12 divide-y divide-[#EDF3F8] border-y border-[#EDF3F8]">
          {ADVANTAGES.map((adv) => (
            <motion.div
              key={adv.number}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35 }}
              className="grid gap-4 py-7 transition-colors hover:bg-[#F7F9FC]/80 sm:px-4 md:grid-cols-12 md:items-center"
            >
              <div className="font-latin text-4xl font-black text-[#A8CEE9] md:col-span-2">
                {adv.number}
              </div>
              <div className="md:col-span-4">
                <div className="font-latin text-xs font-bold tracking-[0.16em] text-[#397DB8]">
                  {adv.enTitle}
                </div>
                <h3 className="mt-1 text-xl font-bold text-[#173B60]">{adv.heTitle}</h3>
              </div>
              <p className="text-base leading-relaxed text-[#647487] md:col-span-6">
                {adv.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
