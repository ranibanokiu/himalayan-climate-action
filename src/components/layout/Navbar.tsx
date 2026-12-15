import { useEffect, useState } from 'react';
import { Menu, X, Mountain, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../../data/climateData';
import { useScrollPosition } from '../../hooks/useScrollPosition';

export function Navbar() {
  const { scrollY } = useScrollPosition();
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = scrollY > 40;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#A8DADC]/15 bg-[#071D2B]/88 py-3 shadow-lg shadow-black/25 backdrop-blur-xl'
          : 'bg-gradient-to-b from-[#071D2B]/75 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
        <a
          href="#home"
          className="group flex items-center gap-3 focus-visible:rounded-md"
          aria-label="Himalayan Climate Action — Home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#A8DADC]/30 bg-[#164B60]/50 text-[#A8DADC] transition-colors group-hover:border-[#A8DADC] group-hover:bg-[#164B60]/80">
            <Mountain className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-sm font-semibold tracking-[0.14em] text-[#F7FAFC] sm:text-base">
              HIMALAYAN CLIMATE ACTION
            </span>
            <span className="mt-1 text-[10px] font-medium tracking-[0.22em] text-[#A8DADC]/80 uppercase">
              Gilgit-Baltistan · Third Pole
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#F7FAFC]/85 transition-colors hover:text-[#A8DADC]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#stay-informed"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E89B43] px-5 py-2.5 text-sm font-semibold text-[#071D2B] transition-all hover:bg-[#f0aa58] hover:shadow-lg hover:shadow-[#E89B43]/25"
          >
            Join the Movement
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#A8DADC]/25 bg-[#164B60]/40 text-[#F7FAFC] transition-colors hover:bg-[#164B60]/70 lg:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="border-t border-[#A8DADC]/15 bg-[#071D2B]/98 px-6 pb-6 pt-4 backdrop-blur-xl lg:hidden"
        >
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-4 py-3 text-base font-medium text-[#F7FAFC]/90 transition-colors hover:bg-[#164B60]/50 hover:text-[#A8DADC]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#stay-informed"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-[#E89B43] px-5 py-3 text-sm font-semibold text-[#071D2B]"
              >
                Join the Movement
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
