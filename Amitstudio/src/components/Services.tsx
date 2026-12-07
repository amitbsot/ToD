import { SERVICES } from '../data/siteContent';
import { ServiceCard } from './ServiceCard';

export function Services({ onSelectService }: { onSelectService: (type: string) => void }) {
  const serviceToTypeMap: Record<string, string> = {
    'web-design-dev': 'אתר תדמית',
    'digital-solutions': 'פתרון דיגיטלי',
    'ai-automation': 'AI ואוטומציה',
  };

  return (
    <section id="services" className="py-20 sm:py-28 bg-[#F7F9FC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-latin text-xs font-bold tracking-[0.18em] text-[#397DB8]">
            WHAT I DO
          </span>
          <h2 className="mt-3 text-3xl font-black text-[#173B60] sm:text-4xl lg:text-5xl">
            מהרעיון ועד לפתרון הדיגיטלי.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#647487] sm:text-lg">
            כל פרויקט מתחיל בצורך אחר. לפעמים מדובר באתר שצריך להציג עסק בצורה טובה יותר, לפעמים
            ברעיון שצריך להפוך למוצר ולפעמים בתהליך עסקי שאפשר לייעל באמצעות טכנולוגיה. המטרה היא
            למצוא את הדרך הנכונה ולבנות פתרון שמשרת את המטרה.
          </p>
        </div>

        <div className="mt-14 space-y-12 lg:space-y-16">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              reverse={index % 2 === 1}
              onSelect={() => onSelectService(serviceToTypeMap[service.id])}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
