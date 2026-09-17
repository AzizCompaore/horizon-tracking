import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Language, NavPage } from '../types';
import { translations } from '../data/translations';
import {
  Menu,
  X,
  ArrowRight,
  Shield,
} from 'lucide-react';

interface NavbarProps {
  currentPage: NavPage;
  onNavigate: (page: NavPage) => void;
  language: Language;
  onToggleLanguage: (lang: Language) => void;
  onOpenQuoteModal: () => void;
  onOpenPortal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  language,
  onToggleLanguage,
  onOpenQuoteModal,
  onOpenPortal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = translations[language].nav;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { page: NavPage; label: string }[] = [
    { page: 'home', label: 'Accueil' },
    { page: 'solutions', label: 'Solutions' },
    { page: 'demo', label: 'Carte en Direct' },
    { page: 'tarifs', label: 'Tarifs' },
    { page: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (page: NavPage) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/85 backdrop-blur-2xl border-b border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.03)]'
          : 'bg-[#F5F5F7]/90 backdrop-blur-xl border-b border-black/[0.03]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 text-left focus:outline-none"
        >
          <Logo variant="dark" size="sm" />
        </button>

        {/* Minimal Apple Segmented Nav Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-1 p-1 bg-black/[0.03] rounded-full border border-black/[0.04]">
          {navItems.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-white text-[#1D1D1F] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Controls (Right) */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Language Switcher */}
          <div className="inline-flex items-center p-0.5 rounded-full bg-black/[0.04] border border-black/[0.04] text-[11px]">
            <button
              onClick={() => onToggleLanguage('fr')}
              className={`px-2.5 py-0.5 rounded-full font-semibold transition-all ${
                language === 'fr'
                  ? 'bg-white text-[#1D1D1F] shadow-[0_1px_4px_rgba(0,0,0,0.08)]'
                  : 'text-[#86868B] hover:text-[#1D1D1F]'
              }`}
            >
              FR
            </button>
            <button
              onClick={() => onToggleLanguage('en')}
              className={`px-2.5 py-0.5 rounded-full font-semibold transition-all ${
                language === 'en'
                  ? 'bg-white text-[#1D1D1F] shadow-[0_1px_4px_rgba(0,0,0,0.08)]'
                  : 'text-[#86868B] hover:text-[#1D1D1F]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Client Portal Link */}
          <button
            onClick={onOpenPortal}
            className="text-xs font-semibold text-[#515154] hover:text-[#1D1D1F] px-3 py-1.5 rounded-full hover:bg-black/[0.03] transition-colors"
          >
            Espace Client
          </button>

          {/* Primary CTA - Apple Pill Button */}
          <button
            onClick={onOpenQuoteModal}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1D1D1F] hover:bg-black text-white text-xs font-semibold shadow-[0_2px_8px_rgba(0,0,0,0.12)] active:scale-95 transition-all"
          >
            <span>Devis Gratuit</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={onOpenQuoteModal}
            className="px-3 py-1.5 rounded-full bg-[#1D1D1F] text-white text-xs font-semibold"
          >
            Devis
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full text-[#1D1D1F] bg-black/[0.04] hover:bg-black/[0.08] transition-colors"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-white border-b border-black/[0.06] px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-3">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className={`flex items-center justify-between px-4 py-2.5 rounded-2xl text-xs font-semibold transition-all ${
                  currentPage === item.page
                    ? 'bg-[#F5F5F7] text-[#1D1D1F] font-bold'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                <span>{item.label}</span>
                {currentPage === item.page && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                )}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-black/[0.05] flex items-center justify-between">
            <button
              onClick={onOpenPortal}
              className="text-xs font-semibold text-[#515154]"
            >
              Espace Client Démo
            </button>
            <div className="inline-flex items-center p-0.5 rounded-full bg-black/[0.04] text-xs">
              <button
                onClick={() => onToggleLanguage('fr')}
                className={`px-2 py-0.5 rounded-full ${language === 'fr' ? 'bg-white font-bold' : ''}`}
              >
                FR
              </button>
              <button
                onClick={() => onToggleLanguage('en')}
                className={`px-2 py-0.5 rounded-full ${language === 'en' ? 'bg-white font-bold' : ''}`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
