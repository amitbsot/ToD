import { NAV_LINKS, SITE_CONFIG } from '../data/siteContent';

export function Footer() {
  return (
    <footer className="border-t border-[#A8CEE9]/40 bg-[#F7F9FC] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
        <div>
          <div className="font-latin text-sm font-black tracking-[0.14em] text-[#173B60]">
            {SITE_CONFIG.brandName}
          </div>
          <p className="mt-1 font-latin text-xs text-[#647487]">{SITE_CONFIG.tagline}</p>
        </div>

        <nav className="flex flex-wrap justify-center gap-5 text-sm text-[#647487]">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-[#173B60]">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="text-xs text-[#647487]">
          © {new Date().getFullYear()} {SITE_CONFIG.brandHebrew}. כל הזכויות שמורות.
        </div>
      </div>
    </footer>
  );
}
