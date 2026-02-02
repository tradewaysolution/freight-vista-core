import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ua';

interface Translations {
  [key: string]: {
    en: string;
    ua: string;
  };
}

export const translations: Translations = {
  // Navigation
  'nav.home': { en: 'Home', ua: 'Головна' },
  'nav.services': { en: 'Services', ua: 'Послуги' },
  'nav.about': { en: 'About', ua: 'Про нас' },
  'nav.contact': { en: 'Contact', ua: 'Контакти' },
  
  // Hero
  'hero.title': { en: 'Your Reliable Path in Logistics', ua: 'Ваш надійний шлях у логістиці' },
  'hero.subtitle': { en: 'Global freight solutions with precision and care. We deliver excellence across continents.', ua: 'Глобальні вантажні рішення з точністю та турботою. Ми доставляємо досконалість на всі континенти.' },
  'hero.cta': { en: 'Get a Quote', ua: 'Отримати пропозицію' },
  'hero.cta.secondary': { en: 'Our Services', ua: 'Наші послуги' },
  
  // Services
  'services.title': { en: 'Our Services', ua: 'Наші послуги' },
  'services.subtitle': { en: 'Comprehensive logistics solutions tailored to your needs', ua: 'Комплексні логістичні рішення, адаптовані до ваших потреб' },
  'services.road.title': { en: 'Road Freight', ua: 'Автоперевезення' },
  'services.road.desc': { en: 'Reliable ground transportation across Europe and beyond. Full and partial load options available.', ua: 'Надійні наземні перевезення по Європі та за її межами. Доступні повні та часткові завантаження.' },
  'services.sea.title': { en: 'Sea Freight', ua: 'Морські перевезення' },
  'services.sea.desc': { en: 'Cost-effective ocean shipping for large cargo volumes. FCL and LCL services worldwide.', ua: 'Економічно ефективні морські перевезення для великих обсягів вантажу. Послуги FCL та LCL по всьому світу.' },
  'services.air.title': { en: 'Air Freight', ua: 'Авіаперевезення' },
  'services.air.desc': { en: 'Fast and secure air cargo solutions for time-sensitive shipments to any destination.', ua: 'Швидкі та безпечні авіаперевезення для термінових вантажів у будь-який пункт призначення.' },
  'services.rail.title': { en: 'Railway Freight', ua: 'Залізничні перевезення' },
  'services.rail.desc': { en: 'Efficient rail transport for heavy cargo across Europe and Asia. Eco-friendly and cost-effective solution.', ua: 'Ефективні залізничні перевезення важких вантажів по Європі та Азії. Екологічне та економічне рішення.' },
  'services.warehouse.title': { en: 'Warehousing', ua: 'Складські послуги' },
  'services.warehouse.desc': { en: 'Modern storage facilities with inventory management and distribution services.', ua: 'Сучасні складські приміщення з управлінням запасами та послугами дистрибуції.' },
  'services.customs.title': { en: 'Customs Clearance', ua: 'Митне оформлення' },
  'services.customs.desc': { en: 'Expert customs brokerage services ensuring smooth border crossings and compliance.', ua: 'Професійні брокерські послуги для безперешкодного перетину кордону та дотримання вимог.' },
  'services.excise.title': { en: 'Excise Stamping & Labeling', ua: 'Акцизне маркування' },
  'services.excise.desc': { en: 'Professional excise stamp and labeling services for alcoholic beverages, ensuring full compliance with import, export, and distribution regulations.', ua: 'Професійні послуги акцизного маркування для алкогольних напоїв, забезпечуючи повну відповідність вимогам імпорту, експорту та дистрибуції.' },
  
  // Clients
  'clients.label': { en: 'Trusted By', ua: 'Нам довіряють' },
  'clients.title': { en: 'Our Clients', ua: 'Наші клієнти' },
  'clients.subtitle': { en: 'Partnering with leading brands across industries', ua: 'Співпрацюємо з провідними брендами різних галузей' },
  
  // Stats
  'stats.years': { en: 'Years of Experience', ua: 'Років досвіду' },
  'stats.deliveries': { en: 'Successful Deliveries', ua: 'Успішних доставок' },
  'stats.countries': { en: 'Countries Served', ua: 'Країн обслуговуємо' },
  'stats.clients': { en: 'Happy Clients', ua: 'Задоволених клієнтів' },
  
  // Contact
  'contact.title': { en: 'Request a Quote', ua: 'Запит пропозиції' },
  'contact.subtitle': { en: 'Get in touch with our team for a customized logistics solution', ua: 'Зв\'яжіться з нашою командою для отримання індивідуального логістичного рішення' },
  'contact.name': { en: 'Full Name', ua: 'Повне ім\'я' },
  'contact.email': { en: 'Email Address', ua: 'Електронна пошта' },
  'contact.phone': { en: 'Phone Number', ua: 'Номер телефону' },
  'contact.service': { en: 'Service Type', ua: 'Тип послуги' },
  'contact.message': { en: 'Message', ua: 'Повідомлення' },
  'contact.submit': { en: 'Send Request', ua: 'Надіслати запит' },
  'contact.select': { en: 'Select a service', ua: 'Оберіть послугу' },
  
  // Footer
  'footer.tagline': { en: 'Delivering excellence across the globe.', ua: 'Доставляємо досконалість по всьому світу.' },
  'footer.quicklinks': { en: 'Quick Links', ua: 'Швидкі посилання' },
  'footer.contact': { en: 'Contact Us', ua: 'Зв\'яжіться з нами' },
  'footer.rights': { en: 'All rights reserved.', ua: 'Всі права захищені.' },
  'footer.address': { en: 'Kyiv, Ukraine', ua: 'Київ, Україна' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) return key;
    return translation[language];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
