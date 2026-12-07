import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpLeft } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/siteContent';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'glass-panel shadow-soft'
              : 'bg-white/65 backdrop-blur-md border border-[#A8CEE9]/35'
          }`}
        >
          <a href="#top" className="group flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173B60] font-latin text-sm font-bold tracking-wider text-white transition-transform duration-300 group-hover:scale-105">
              AB
            </span>
            <div className="leading-tight">
              <div className="font-latin text-xs font-bold tracking-[0.14em] text-[#173B60]">
                {SITE_CONFIG.brandName}
              </div>
              <div className="text-[11px] text-[#647487]">Digital Creative Studio</div>
            </div>
          </a>

          <nav aria-label="ניווט ראשי" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#1C2B3A]/80 transition-colors hover:text-[#397DB8]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#173B60] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#397DB8] hover:shadow-soft"
            >
              <span>בואו נדבר</span>
              <ArrowUpLeft className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'סגירת תפריט' : 'פתיחת תפריט'}
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#A8CEE9]/50 bg-white text-[#173B60] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="mx-4 mt-2 rounded-2xl border border-[#A8CEE9]/50 bg-white/95 p-5 shadow-elevated backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-medium text-[#1C2B3A] transition-colors hover:bg-[#EDF3F8]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#173B60] px-5 py-3.5 text-base font-semibold text-white"
              >
                <span>בואו נדבר על הפרויקט שלכם</span>
                <ArrowUpLeft className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
