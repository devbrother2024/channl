import { useState, useEffect } from 'react';
import { useI18n } from '../i18n';
import LanguageSwitcher from './LanguageSwitcher';

function ChannlLogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M2 12 Q6 4 12 4 Q18 4 22 12 Q18 20 12 20 Q6 20 2 12Z" stroke="white" strokeWidth="2" fill="none" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="3" fill="white" />
      <path d="M12 9 L12 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function Navbar() {
  const { t } = useI18n();
  const links = [
    { label: t.nav.features, target: 'features' },
    { label: t.nav.pricing, target: 'pricing' },
    { label: t.nav.contact, target: 'contact' },
  ];
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      requestAnimationFrame(() => setMenuVisible(true));
    } else {
      setMenuVisible(false);
    }
  }, [menuOpen]);

  const handleTransitionEnd = () => {
    if (!menuVisible) setMenuOpen(false);
  };

  const handleLinkClick = (target: string) => {
    setMenuVisible(false);
    setTimeout(() => setMenuOpen(false), 200);
    scrollToSection(target);
  };

  return (
    <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 bg-navy flex items-center justify-center rounded-full">
            <ChannlLogo size={18} />
          </div>
          <span className="font-heading font-bold text-xl text-navy tracking-tight">Channl</span>
        </div>

        {/* Nav Links — desktop */}
        <div className="hidden md:flex items-center gap-8 flex-1 justify-center">
          {links.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => scrollToSection(link.target)}
              className="font-body text-[15px] text-muted hover:text-navy transition-colors duration-150"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Actions — desktop */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <LanguageSwitcher />
          <button type="button" className="font-body text-[15px] text-muted hover:text-navy transition-colors duration-150">
            {t.nav.login}
          </button>
          <button type="button" className="flex items-center gap-2 bg-navy hover:bg-navy-light text-white font-body font-semibold text-[14px] px-5 py-2.5 rounded-sm transition-all duration-200 hover:shadow-lg hover:-translate-y-px group">
            {t.nav.getStarted}
            <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        {/* Hamburger — mobile */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
          onClick={() => menuOpen ? setMenuVisible(false) : setMenuOpen(true)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1A103C" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            {menuOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div
          className={`md:hidden bg-white border-t border-gray-100 px-5 flex flex-col gap-4 overflow-hidden transition-all duration-200 ease-out ${
            menuVisible ? 'max-h-[400px] py-4 opacity-100' : 'max-h-0 py-0 opacity-0'
          }`}
          onTransitionEnd={handleTransitionEnd}
        >
          {links.map((link) => (
            <button
              key={link.label}
              type="button"
              className="font-body text-[15px] text-muted hover:text-navy transition-colors text-left"
              onClick={() => handleLinkClick(link.target)}
            >
              {link.label}
            </button>
          ))}
          <div className="border-t border-gray-100 pt-4 flex flex-col gap-3">
            <div className="flex justify-center"><LanguageSwitcher /></div>
            <button type="button" className="font-body text-[15px] text-muted hover:text-navy text-left">
              {t.nav.login}
            </button>
            <button type="button" className="flex items-center justify-center gap-2 bg-navy text-white font-body font-semibold text-[14px] px-5 py-3 rounded-sm w-full">
              {t.nav.getStarted}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
