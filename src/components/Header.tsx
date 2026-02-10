import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, LogIn } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Logo from './Logo';
import { Button } from './ui/button';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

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

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ua' : 'en');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md shadow-card border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="container-tight">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="flex-shrink-0">
            <Logo variant={isScrolled ? 'dark' : 'light'} />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className={`text-sm font-medium transition-colors duration-200 hover:text-primary ${
                  isScrolled ? 'text-foreground' : 'text-white'
                }`}
              >
                {t(item.key)}
              </a>
            ))}
          </nav>

          {/* Language Switcher, Partner Login & CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleLanguage}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:bg-primary/10 ${
                isScrolled ? 'text-foreground' : 'text-white'
              }`}
            >
              <Globe size={18} />
              <span className="uppercase">{language}</span>
            </button>
            <Button
              variant="outline"
              size="sm"
              className={`gap-2 ${
                isScrolled 
                  ? 'border-border text-foreground hover:bg-muted' 
                  : 'border-white/30 text-white hover:bg-white/10'
              }`}
            >
              <LogIn size={16} />
              {t('portal.login')}
            </Button>
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow"
              size="sm"
            >
              {t('hero.cta')}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 ${isScrolled ? 'text-foreground' : 'text-white'}`}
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
              <div className="flex items-center justify-between pt-4 border-t border-border mt-2">
                <button
                  onClick={toggleLanguage}
                  className="flex items-center gap-2 text-foreground px-4 py-2"
                >
                  <Globe size={18} />
                  <span className="uppercase font-medium">{language}</span>
                </button>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="gap-1">
                    <LogIn size={14} />
                    {t('portal.login')}
                  </Button>
                  <Button className="bg-primary text-primary-foreground" size="sm">
                    {t('hero.cta')}
                  </Button>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
