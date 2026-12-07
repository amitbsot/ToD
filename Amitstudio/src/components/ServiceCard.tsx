import { motion } from 'framer-motion';
import { Check, ArrowUpLeft } from 'lucide-react';
import type { ServiceItem } from '../data/siteContent';
import { ServiceVisual } from './ServiceVisuals';

export function ServiceCard({
  service,
  reverse,
  onSelect,
}: {
  service: ServiceItem;
  reverse: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="grid items-center gap-8 rounded-[32px] border border-[#A8CEE9]/40 bg-white p-6 sm:p-10 shadow-soft transition-colors hover:border-[#397DB8]/50 lg:grid-cols-12 lg:gap-12"
    >
      <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
        <div className="flex items-center gap-3">
          <span className="font-latin text-sm font-black text-[#75C8C0]">
            SERVICE {service.number}
          </span>
          <span className="h-px w-8 bg-[#A8CEE9]" />
          <span className="font-latin text-xs font-bold tracking-[0.14em] text-[#397DB8]">
            {service.enLabel}
          </span>
        </div>

        <h3 className="mt-4 text-2xl font-black text-[#173B60] sm:text-3xl">{service.title}</h3>
        <p className="mt-4 text-base leading-relaxed text-[#647487]">{service.description}</p>

        <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {service.deliverables.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm text-[#1C2B3A]">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EDF3F8] text-[#397DB8]">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-2xl bg-[#EDF3F8]/70 p-4 border-r-4 border-[#397DB8]">
          <div className="text-xs font-bold text-[#173B60]">הערך עבורכם</div>
          <p className="mt-1 text-sm leading-relaxed text-[#1C2B3A]/85">{service.clientValue}</p>
        </div>

        <button
          type="button"
          onClick={onSelect}
          className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#173B60] transition-colors hover:text-[#397DB8]"
        >
          <span>בואו נדבר על שירות זה</span>
          <ArrowUpLeft className="h-4 w-4" />
        </button>
      </div>

      <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
        <ServiceVisual type={service.visualKey} />
      </div>
    </motion.div>
  );
}
