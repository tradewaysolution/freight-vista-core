import React from 'react';
import { Facebook, Linkedin, Instagram, ArrowUp, Phone, Mail, MessageCircle, Send } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Logo from './Logo';

const PHONE_NUMBER = '380441234567'; // Replace with actual phone number
const EMAIL = 'info@tradewaysolution.com';

const Footer: React.FC = () => {
  const { t, language } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { key: 'nav.home', href: '#home' },
    { key: 'nav.services', href: '#services' },
    { key: 'nav.technology', href: '#technology' },
    { key: 'nav.contact', href: '#contact' },
  ];

  const services = [
    { key: 'services.excise.title', href: '#services' },
    { key: 'services.warehouse.title', href: '#services' },
    { key: 'services.freight.title', href: '#services' },
  ];

  const socialLinks = [
    { icon: <Facebook className="h-5 w-5" />, href: '#', label: 'Facebook' },
    { icon: <Linkedin className="h-5 w-5" />, href: '#', label: 'LinkedIn' },
    { icon: <Instagram className="h-5 w-5" />, href: '#', label: 'Instagram' },
  ];

  const contactMethods = [
    { 
      icon: <MessageCircle className="h-4 w-4" />, 
      label: 'WhatsApp', 
      href: `https://wa.me/${PHONE_NUMBER}` 
    },
    { 
      icon: <Phone className="h-4 w-4" />, 
      label: 'Viber', 
      href: `viber://chat?number=%2B${PHONE_NUMBER}` 
    },
    { 
      icon: <Send className="h-4 w-4" />, 
      label: 'Telegram', 
      href: `https://t.me/+${PHONE_NUMBER}` 
    },
  ];

  return (
    <footer className="bg-navy text-white">
      {/* Main Footer */}
      <div className="container-tight py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo variant="light" className="mb-6" />
            <p className="text-white/70 leading-relaxed mb-4">
              {t('footer.tagline')}
            </p>
            <p className="text-primary font-semibold text-sm mb-6">
              {t('footer.b2b')}
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="p-3 rounded-lg bg-white/10 text-white/80 hover:bg-primary hover:text-white transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">{t('footer.quicklinks')}</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-primary transition-colors duration-200"
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">{t('nav.services')}</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.key}>
                  <a
                    href={service.href}
                    className="text-white/70 hover:text-primary transition-colors duration-200"
                  >
                    {t(service.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6">{t('footer.contact')}</h4>
            <ul className="space-y-3 text-white/70">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <a href={`tel:+${PHONE_NUMBER}`} className="hover:text-primary transition-colors">
                  +{PHONE_NUMBER.slice(0,3)} {PHONE_NUMBER.slice(3,5)} {PHONE_NUMBER.slice(5,8)} {PHONE_NUMBER.slice(8)}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <a href={`mailto:${EMAIL}`} className="hover:text-primary transition-colors">
                  {EMAIL}
                </a>
              </li>
              <li className="pt-2">
                <p className="text-sm mb-2">{language === 'ua' ? 'Месенджери:' : 'Messengers:'}</p>
                <div className="flex items-center gap-2">
                  {contactMethods.map((method) => (
                    <a
                      key={method.label}
                      href={method.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white/10 text-white/80 hover:bg-primary hover:text-white transition-all duration-300"
                      title={method.label}
                    >
                      {method.icon}
                    </a>
                  ))}
                </div>
              </li>
              <li className="pt-2">{t('footer.address')}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 18+ Warning & Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-tight py-6">
          {/* 18+ Warning */}
          <div className="text-center mb-4">
            <p className="text-white/50 text-xs">
              ⚠️ {t('footer.alcohol18')}
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm">
              © {new Date().getFullYear()} TradeWaySolution. {t('footer.rights')}
            </p>
            
            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="p-3 rounded-lg bg-white/10 text-white/80 hover:bg-primary hover:text-white transition-all duration-300 group"
              aria-label="Back to top"
            >
              <ArrowUp className="h-5 w-5 transition-transform group-hover:-translate-y-1" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
