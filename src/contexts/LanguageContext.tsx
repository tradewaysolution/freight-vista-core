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
  'nav.technology': { en: 'Technology', ua: 'Технології' },
  'nav.about': { en: 'About', ua: 'Про нас' },
  'nav.contact': { en: 'Contact', ua: 'Контакти' },
  
  // Hero
  'hero.title': { 
    en: 'B2B Alcohol Logistics & Excise Labeling: Ireland ↔ Ukraine', 
    ua: 'B2B Логістика алкоголю та акцизне маркування: Ірландія ↔ Україна' 
  },
  'hero.subtitle': { 
    en: 'Comprehensive supply chain solutions for importers. Professional application of customer-provided excise stamps, labeling, and secure bonded warehousing.', 
    ua: 'Комплексні рішення ланцюга постачання для імпортерів. Професійне нанесення наданих клієнтом акцизних марок, маркування та безпечне митне складування.' 
  },
  'hero.cta': { en: 'Get a Logistics Quote', ua: 'Отримати розрахунок логістики' },
  'hero.cta.secondary': { en: 'Our Services', ua: 'Наші послуги' },
  'hero.badge': { en: 'B2B Alcohol Supply Chain — Ireland ↔ Poland ↔ Ukraine', ua: 'B2B Ланцюг постачання алкоголю — Ірландія ↔ Польща ↔ Україна' },
  
  // Services
  'services.title': { en: 'Core Services', ua: 'Основні послуги' },
  'services.subtitle': { en: 'End-to-end logistics for excise goods between Ireland, Poland, and Ukraine', ua: 'Комплексна логістика підакцизних товарів між Ірландією, Польщею та Україною' },
  
  'services.excise.title': { en: 'Excise Marking & Labeling', ua: 'Акцизне маркування та етикетування' },
  'services.excise.desc': { en: 'High-precision application of customer-provided excise stamps, including new 2026 DataMatrix digital codes. Printing and application of compliant back-labels (translation/ingredients).', ua: 'Високоточне нанесення наданих клієнтом акцизних марок, включаючи нові цифрові коди DataMatrix 2026. Друк та нанесення контретикеток відповідно до вимог (переклад/склад).' },
  
  'services.warehouse.title': { en: 'Bonded Warehousing', ua: 'Митне складування' },
  'services.warehouse.desc': { en: 'Strategic consolidation hubs in Ireland and Poland. Secure storage, palletizing, and cargo handling under customs control.', ua: 'Стратегічні консолідаційні хаби в Ірландії та Польщі. Безпечне зберігання, палетизація та обробка вантажів під митним контролем.' },
  
  'services.freight.title': { en: 'Cross-Border Freight', ua: 'Міжнародні перевезення' },
  'services.freight.desc': { en: 'Regular dedicated routes for excise goods between Ireland, Poland, and Ukraine. Full documentation support.', ua: 'Регулярні виділені маршрути для підакцизних товарів між Ірландією, Польщею та Україною. Повна підтримка документації.' },
  
  // Technology
  'tech.title': { en: 'Quality & Technology', ua: 'Якість і технології' },
  'tech.subtitle': { en: 'Modern equipment and processes ensuring 100% compliance', ua: 'Сучасне обладнання та процеси, що забезпечують 100% відповідність' },
  
  'tech.digital.title': { en: 'Digital Verification', ua: 'Цифрова верифікація' },
  'tech.digital.desc': { en: 'Equipment for scanning and verifying 2026 Digital Excise Stamps (DataMatrix) to ensure 100% accuracy.', ua: 'Обладнання для сканування та верифікації цифрових акцизних марок 2026 (DataMatrix) для забезпечення 100% точності.' },
  
  'tech.inventory.title': { en: 'Real-time Inventory', ua: 'Інвентаризація в реальному часі' },
  'tech.inventory.desc': { en: 'Photo-reports of incoming/outgoing pallets and precise tracking of excise stamp consumption.', ua: 'Фотозвіти вхідних/вихідних палет та точне відстеження витрат акцизних марок.' },
  
  'tech.scale.title': { en: 'Scalability', ua: 'Масштабованість' },
  'tech.scale.desc': { en: 'Ability to process large-scale shipments with strict deadlines.', ua: 'Здатність обробляти великі партії вантажів з жорсткими дедлайнами.' },
  
  // Clients
  'clients.label': { en: 'Trusted By', ua: 'Нам довіряють' },
  'clients.title': { en: 'Our Partners', ua: 'Наші партнери' },
  'clients.subtitle': { en: 'Partnering with leading alcohol brands and distributors', ua: 'Співпрацюємо з провідними алкогольними брендами та дистриб\'юторами' },
  
  // Partner Portal
  'portal.title': { en: 'Partner Portal', ua: 'Портал партнера' },
  'portal.desc': { en: 'A dedicated dashboard for distributors to track their shipment\'s marking status and stock levels in real-time.', ua: 'Виділена панель для дистриб\'юторів для відстеження статусу маркування відправлень та рівнів запасів у реальному часі.' },
  'portal.login': { en: 'Partner Login', ua: 'Вхід для партнерів' },
  
  // Logistics Map
  'map.title': { en: 'Our Logistics Corridor', ua: 'Наш логістичний коридор' },
  'map.subtitle': { en: 'Dublin — European Hubs — Ukraine', ua: 'Дублін — Європейські хаби — Україна' },
  
  // Contact / Quote Form
  'contact.title': { en: 'Get a Logistics Quote', ua: 'Отримати розрахунок логістики' },
  'contact.subtitle': { en: 'Tailored B2B logistics solutions for alcohol importers', ua: 'Індивідуальні B2B логістичні рішення для імпортерів алкоголю' },
  'contact.name': { en: 'Company Name', ua: 'Назва компанії' },
  'contact.email': { en: 'Email Address', ua: 'Електронна пошта' },
  'contact.phone': { en: 'Phone Number', ua: 'Номер телефону' },
  'contact.from': { en: 'From (Country/City)', ua: 'Звідки (Країна/Місто)' },
  'contact.to': { en: 'To (Country/City)', ua: 'Куди (Країна/Місто)' },
  'contact.cargo': { en: 'Product Type', ua: 'Тип продукції' },
  'contact.weight': { en: 'Volume (pallets/cases)', ua: 'Об\'єм (палети/ящики)' },
  'contact.excise': { en: 'Excise stamping required?', ua: 'Потрібне акцизне маркування?' },
  'contact.message': { en: 'Additional Details', ua: 'Додаткові деталі' },
  'contact.submit': { en: 'Get a Logistics Quote', ua: 'Отримати розрахунок логістики' },
  
  // Footer
  'footer.tagline': { en: 'B2B alcohol logistics & excise labeling services. Ireland ↔ Poland ↔ Ukraine.', ua: 'B2B логістика алкоголю та акцизне маркування. Ірландія ↔ Польща ↔ Україна.' },
  'footer.quicklinks': { en: 'Quick Links', ua: 'Швидкі посилання' },
  'footer.contact': { en: 'Contact Us', ua: 'Зв\'яжіться з нами' },
  'footer.rights': { en: 'All rights reserved.', ua: 'Всі права захищені.' },
  'footer.address': { en: 'Ireland / Poland / Ukraine', ua: 'Ірландія / Польща / Україна' },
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
