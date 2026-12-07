import { memo, useState, useEffect, useCallback } from 'react';
import { Menu, X } from 'lucide-react';
import { businessConfig } from '../config/business';

export interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'programs', label: 'Programs' },
  { id: 'why-iron-district', label: 'About' },
  { id: 'trainers', label: 'Trainers' },
  { id: 'membership', label: 'Membership' },
  { id: 'schedule', label: 'Schedule' },
];

interface HeaderProps {
  activeSection: string;
}

export const Header = memo(function Header({ activeSection }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = useCallback(() => {
    setMobileOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0A]/98 border-b border-[#2C2C2C]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7F542]"
        >
          <span className="w-1.5 md:w-2 h-6 md:h-7 bg-[#C7F542] shrink-0" aria-hidden="true" />
          <span className="font-headline text-[24px] md:text-[28px] font-bold uppercase tracking-tight text-[#F5F5F5] leading-none">
            {businessConfig.name}
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links (Desktop) */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`text-xs font-semibold uppercase tracking-[0.75px] whitespace-nowrap shrink-0 transition-colors duration-150 py-1 border-b-2 ${
                  isActive
                    ? 'text-[#C7F542] border-[#C7F542]'
                    : 'text-[#929292] border-transparent hover:text-[#F5F5F5]'
                } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7F542]`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#free-trial"
            className="inline-flex items-center justify-center bg-[#C7F542] text-[#0A0A0A] hover:bg-[#DAFF74] px-4 py-2.5 md:px-6 md:py-3 rounded-[2px] text-xs md:text-sm font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7F542]"
          >
            Join Now
          </a>

          <button
            type="button"
            onClick={toggleMenu}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 bg-[#151515] border border-[#2C2C2C] text-[#F5F5F5] hover:border-[#C7F542] rounded-[2px] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7F542]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Compositor-only Animated Mobile Navigation Drawer (transform + opacity) */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`lg:hidden absolute inset-x-0 top-full bg-[#151515] border-b border-[#2C2C2C] transition-[transform,opacity] duration-150 ease-out origin-top ${
          mobileOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-2 pointer-events-none invisible'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="px-5 py-3 flex flex-col">
          <a
            href="#home"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={handleLinkClick}
            className={`py-3 border-b border-[#1E1E1E] text-sm font-semibold uppercase tracking-wider transition-colors ${
              activeSection === 'home' ? 'text-[#C7F542]' : 'text-[#F5F5F5]'
            }`}
          >
            Home
          </a>
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={handleLinkClick}
                className={`py-3 border-b border-[#1E1E1E] text-sm font-semibold uppercase tracking-wider transition-colors ${
                  isActive ? 'text-[#C7F542]' : 'text-[#929292] hover:text-[#F5F5F5]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="#contact"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={handleLinkClick}
            className={`py-3 text-sm font-semibold uppercase tracking-wider transition-colors ${
              activeSection === 'contact' ? 'text-[#C7F542]' : 'text-[#929292] hover:text-[#F5F5F5]'
            }`}
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
});
