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
  
  // Hero - Updated for Google Ads relevance
  'hero.title': { 
    en: 'FTL LTL Freight Ukraine ↔ Europe | Alcohol from Ireland + Excise in Poland', 
    ua: 'Доставка FTL LTL Україна ↔ Європа | Алкоголь з Ірландії + акциз у Польщі' 
  },
  'hero.subtitle': { 
    en: 'Professional freight forwarding services between Ukraine and Europe. Specialized in alcohol logistics with excise stamping in Poland.', 
    ua: 'Професійні послуги вантажних перевезень між Україною та Європою. Спеціалізація на логістиці алкоголю з акцизним маркуванням у Польщі.' 
  },
  'hero.cta': { en: 'Get Quote', ua: 'Отримати розрахунок' },
  'hero.cta.secondary': { en: 'Our Services', ua: 'Наші послуги' },
  
  // Services
  'services.title': { en: 'Our Services', ua: 'Наші послуги' },
  'services.subtitle': { en: 'Comprehensive logistics solutions for Ukraine-Europe freight', ua: 'Комплексні логістичні рішення для вантажів Україна-Європа' },
  'services.road.title': { en: 'FTL/LTL Road Freight', ua: 'FTL/LTL Автоперевезення' },
  'services.road.desc': { en: 'Full and partial truck load transportation Ukraine ↔ Europe. Reliable ground freight forwarding services.', ua: 'Повні та часткові завантаження Україна ↔ Європа. Надійні послуги автоперевезень.' },
  'services.warehouse.title': { en: 'Warehousing', ua: 'Складські послуги' },
  'services.warehouse.desc': { en: 'Modern storage facilities with inventory management and distribution services in Poland and Ukraine.', ua: 'Сучасні складські приміщення з управлінням запасами та послугами дистрибуції в Польщі та Україні.' },
  'services.customs.title': { en: 'Customs Clearance', ua: 'Митне оформлення' },
  'services.customs.desc': { en: 'Expert customs brokerage services ensuring smooth border crossings Ukraine-Europe.', ua: 'Професійні брокерські послуги для безперешкодного перетину кордону Україна-Європа.' },
  'services.excise.title': { en: 'Excise Stamping Poland', ua: 'Акцизне маркування Польща' },
  'services.excise.desc': { en: 'Professional excise stamp and labeling services for alcohol from Ireland and Europe in Poland. Full compliance with regulations.', ua: 'Професійні послуги акцизного маркування для алкоголю з Ірландії та Європи в Польщі. Повна відповідність вимогам.' },
  'services.alcohol.title': { en: 'Alcohol Logistics Ireland', ua: 'Логістика алкоголю Ірландія' },
  'services.alcohol.desc': { en: 'Specialized transport of alcoholic beverages from Ireland to Ukraine. Complete documentation and excise handling.', ua: 'Спеціалізоване перевезення алкогольних напоїв з Ірландії в Україну. Повне оформлення документів та акцизу.' },
  
  // Clients
  'clients.label': { en: 'Trusted By', ua: 'Нам довіряють' },
  'clients.title': { en: 'Our Clients', ua: 'Наші клієнти' },
  'clients.subtitle': { en: 'Partnering with leading brands across industries', ua: 'Співпрацюємо з провідними брендами різних галузей' },
  
  // Contact / Quote Form
  'contact.title': { en: 'Request a Quote', ua: 'Запит розрахунку' },
  'contact.subtitle': { en: 'Get a customized freight quote for Ukraine-Europe logistics', ua: 'Отримайте індивідуальний розрахунок для логістики Україна-Європа' },
  'contact.name': { en: 'Company Name', ua: 'Назва компанії' },
  'contact.email': { en: 'Email Address', ua: 'Електронна пошта' },
  'contact.phone': { en: 'Phone Number', ua: 'Номер телефону' },
  'contact.from': { en: 'From (Country/City)', ua: 'Звідки (Країна/Місто)' },
  'contact.to': { en: 'To (City in Ukraine)', ua: 'Куди (Місто в Україні)' },
  'contact.cargo': { en: 'Cargo Type', ua: 'Тип вантажу' },
  'contact.weight': { en: 'Weight/Volume', ua: 'Вага/Об\'єм' },
  'contact.alcohol': { en: 'Alcohol cargo?', ua: 'Алкогольний вантаж?' },
  'contact.message': { en: 'Additional Details', ua: 'Додаткові деталі' },
  'contact.submit': { en: 'Get Quote', ua: 'Отримати розрахунок' },
  'contact.select': { en: 'Select a service', ua: 'Оберіть послугу' },
  
  // Footer
  'footer.tagline': { en: 'Professional freight forwarding Ukraine ↔ Europe. B2B services.', ua: 'Професійні вантажні перевезення Україна ↔ Європа. Послуги для бізнесу.' },
  'footer.quicklinks': { en: 'Quick Links', ua: 'Швидкі посилання' },
  'footer.contact': { en: 'Contact Us', ua: 'Зв\'яжіться з нами' },
  'footer.rights': { en: 'All rights reserved.', ua: 'Всі права захищені.' },
  'footer.address': { en: 'Poland / Ukraine', ua: 'Польща / Україна' },
  'footer.b2b': { en: 'Business services only (B2B)', ua: 'Послуги для бізнесу (B2B)' },
  'footer.alcohol18': { en: 'Alcohol services for 18+ only', ua: 'Послуги з алкоголем тільки для осіб 18+' },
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
