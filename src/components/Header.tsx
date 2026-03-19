import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle, Send } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import Logo from './Logo';
import { Button } from './ui/button';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  // On non-home pages, always use the solid header style
  const useSolidHeader = !isHomePage || isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { key: 'nav.home', href: '#home' },
    { key: 'nav.services', href: '#services' },
    { key: 'nav.technology', href: '#technology' },
    { key: 'nav.contact', href: '#contact' },
  ];


  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        useSolidHeader
          ? 'bg-background/95 backdrop-blur-md shadow-card border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="container-tight">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="flex-shrink-0">
            <Logo variant={useSolidHeader ? 'dark' : 'light'} />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className={`text-sm font-bold transition-colors duration-200 hover:text-primary ${
                  useSolidHeader ? 'text-foreground' : 'text-white'
                }`}
              >
                {t(item.key)}
              </a>
            ))}
          </nav>

          {/* Language Switcher, Contact & CTA */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setLanguage('ua')}
                className={`px-2 py-1 rounded text-sm font-bold transition-all duration-200 ${
                  language === 'ua'
                    ? 'bg-primary text-primary-foreground'
                    : useSolidHeader ? 'text-foreground hover:bg-primary/10' : 'text-white/70 hover:bg-white/10'
                }`}
              >
                UA
              </button>
              <span className={`text-sm ${useSolidHeader ? 'text-foreground/40' : 'text-white/40'}`}>|</span>
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded text-sm font-bold transition-all duration-200 ${
                  language === 'en'
                    ? 'bg-primary text-primary-foreground'
                    : useSolidHeader ? 'text-foreground hover:bg-primary/10' : 'text-white/70 hover:bg-white/10'
                }`}
              >
                EN
              </button>
            </div>
            <a
              href="https://wa.me/380914819192"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-md transition-all duration-200 hover:bg-primary/10 ${
                useSolidHeader ? 'text-foreground' : 'text-white'
              }`}
              title="WhatsApp"
            >
              <MessageCircle size={18} />
            </a>
            <a
              href="https://t.me/tradewaysolution"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-md transition-all duration-200 hover:bg-primary/10 ${
                useSolidHeader ? 'text-foreground' : 'text-white'
              }`}
              title="Telegram"
            >
              <Send size={18} />
            </a>
            <a
              href="tel:+380914819192"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:bg-primary/10 ${
                useSolidHeader ? 'text-foreground' : 'text-white'
              }`}
            >
              <Phone size={16} />
              <span>+380 91 481 91 92</span>
              <span className="ml-1 px-1.5 py-0.5 text-[10px] font-bold bg-primary text-primary-foreground rounded">24/7</span>
            </a>
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow font-bold text-sm px-5"
              size="sm"
              asChild
            >
              <a href="#contact">{t('hero.cta')}</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 ${useSolidHeader ? 'text-foreground' : 'text-white'}`}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 right-0 bg-background border-b border-border shadow-lg animate-fade-in">
            <nav className="flex flex-col p-4 gap-2">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-foreground hover:text-primary py-3 px-4 rounded-md hover:bg-muted transition-colors"
                >
                  {t(item.key)}
                </a>
              ))}
              <div className="flex items-center gap-3 pt-4 border-t border-border mt-2">
                <a href="tel:+380914819192" className="flex items-center gap-1.5 text-foreground text-sm">
                  <Phone size={16} />
                  +380 91 481 91 92
                  <span className="ml-1 px-1.5 py-0.5 text-[10px] font-bold bg-primary text-primary-foreground rounded">24/7</span>
                </a>
                <a href="https://wa.me/380914819192" target="_blank" rel="noopener noreferrer" className="p-2 text-foreground hover:text-primary">
                  <MessageCircle size={18} />
                </a>
                <a href="https://t.me/tradewaysolution" target="_blank" rel="noopener noreferrer" className="p-2 text-foreground hover:text-primary">
                  <Send size={18} />
                </a>
              </div>
              <div className="flex items-center justify-between pt-3">
                <div className="flex items-center gap-1 px-4 py-2">
                  <button
                    onClick={() => setLanguage('ua')}
                    className={`px-3 py-1 rounded text-sm font-bold transition-all ${
                      language === 'ua' ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-muted'
                    }`}
                  >
                    UA
                  </button>
                  <span className="text-foreground/40">|</span>
                  <button
                    onClick={() => setLanguage('en')}
                    className={`px-3 py-1 rounded text-sm font-bold transition-all ${
                      language === 'en' ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-muted'
                    }`}
                  >
                    EN
                  </button>
                </div>
                <Button className="bg-primary text-primary-foreground" size="sm" asChild>
                  <a href="#contact">{t('hero.cta')}</a>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
