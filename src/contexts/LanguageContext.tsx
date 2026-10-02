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
    en: 'Alcohol Logistics Europe ↔ Ukraine', 
    ua: 'Логістика алкоголю Європа ↔ Україна' 
  },
  'hero.subtitle': { 
    en: 'Alcohol import logistics from Europe to Ukraine: excise marking, bonded warehouse in Poland, customs clearance and delivery — all in one place.', 
    ua: 'Імпорт алкоголю з Європи в Україну: акцизне маркування, митне складування в Польщі, митне оформлення та доставка — все в одному місці.' 
  },
  'hero.cta': { en: 'Get a Logistics Quote', ua: 'Отримати розрахунок логістики' },
  'hero.cta.secondary': { en: 'Our Services', ua: 'Наші послуги' },
  'hero.badge': { en: 'Freight Forwarding Alcohol Ukraine', ua: 'Логістика алкоголю Україна — під ключ' },
  
  // Services
  'services.title': { en: 'Core Services', ua: 'Основні послуги' },
  'services.subtitle': { en: 'End-to-end alcohol logistics and freight forwarding between Europe, Poland, and Ukraine', ua: 'Комплексна логістика алкоголю та міжнародні перевезення між Європою, Польщею та Україною' },
  
  'services.excise.title': { en: 'Excise Marking & Back-Labeling', ua: 'Акцизне маркування та нанесення контретикеток' },
  'services.excise.desc': { en: 'High-precision excise marking for alcohol with customer-provided stamps, including new 2026 DataMatrix digital codes. Printing and application of compliant back-labels (translation/ingredients).', ua: 'Високоточне акцизне маркування алкоголю наданими клієнтом марками, включаючи нові DataMatrix акцизні марки 2026. Друк та нанесення контретикеток відповідно до вимог (переклад/склад).' },
  
  'services.warehouse.title': { en: 'Bonded Warehousing', ua: 'Митне складування' },
  'services.warehouse.desc': { en: 'Bonded warehouse in Poland for alcohol storage and consolidation. Secure palletizing and cargo handling under customs control for alcohol import logistics.', ua: 'Митне складування алкоголю в Польщі — зберігання та консолідація. Безпечна палетизація та обробка вантажів під митним контролем для імпорту алкоголю з Європи.' },
  
  'services.freight.title': { en: 'Cross-Border Freight', ua: 'Міжнародні перевезення' },
  'services.freight.desc': { en: 'Dedicated freight forwarding for alcohol between Europe and Ukraine. Regular routes for excise goods with full documentation support.', ua: 'Виділені міжнародні перевезення алкоголю між Європою та Україною. Регулярні маршрути для підакцизних товарів з повною підтримкою документації.' },
  
  // Technology
  'tech.title': { en: 'Quality & Technology', ua: 'Якість і технології' },
  'tech.subtitle': { en: 'Modern equipment and processes ensuring 100% compliance', ua: 'Сучасне обладнання та процеси, що забезпечують 100% відповідність' },
  
  'tech.digital.title': { en: 'Digital Verification', ua: 'Цифрова верифікація' },
  'tech.digital.desc': { en: 'Equipment for scanning and verifying 2026 DataMatrix digital excise stamps on alcohol bottles to ensure 100% accuracy and compliance.', ua: 'Обладнання для сканування та верифікації DataMatrix акцизних марок 2026 на пляшках з алкоголем для забезпечення 100% точності та відповідності.' },
  
  'tech.inventory.title': { en: 'Real-time Inventory', ua: 'Інвентаризація в реальному часі' },
  'tech.inventory.desc': { en: 'Photo-reports of incoming/outgoing pallets and precise tracking of excise stamp consumption.', ua: 'Фотозвіти вхідних/вихідних палет та точне відстеження витрат акцизних марок.' },
  
  'tech.scale.title': { en: 'Scalability', ua: 'Масштабованість' },
  'tech.scale.desc': { en: 'Ability to process large-scale shipments with strict deadlines.', ua: 'Здатність обробляти великі партії вантажів з жорсткими дедлайнами.' },
  
  'tech.insurance.title': { en: 'Safe & Insured', ua: 'Безпека та страхування' },
  'tech.insurance.desc': { en: '100% financial protection for excise goods. We provide comprehensive insurance coverage that goes beyond standard CMR for all shipments.', ua: '100% фінансовий захист підакцизних товарів. Ми надаємо комплексне страхове покриття, що перевищує стандартне CMR для всіх відправлень.' },
  
  'tech.support.title': { en: '24/7 Dedicated Support', ua: 'Підтримка 24/7' },
  'tech.support.desc': { en: 'Real-time communication and support at every stage. We are available 24/7 to provide updates on your excise cargo.', ua: 'Комунікація та підтримка в реальному часі на кожному етапі. Ми доступні 24/7 для надання оновлень щодо вашого підакцизного вантажу.' },
  
  // Clients
  'clients.label': { en: 'Trusted By', ua: 'Нам довіряють' },
  'clients.title': { en: 'Brands We Work With', ua: 'Бренди з якими ми працюємо' },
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
  'footer.tagline': { en: 'B2B alcohol logistics & excise labeling services. Europe ↔ Poland ↔ Ukraine.', ua: 'B2B логістика алкоголю та акцизне маркування. Європа ↔ Польща ↔ Україна.' },
  'footer.quicklinks': { en: 'Quick Links', ua: 'Швидкі посилання' },
  'footer.contact': { en: 'Contact Us', ua: 'Зв\'яжіться з нами' },
  'footer.rights': { en: 'All rights reserved.', ua: 'Всі права захищені.' },
  'footer.address': { en: 'Warsaw, Poland · Kyiv, Ukraine', ua: 'Варшава, Польща · Київ, Україна' },
  'footer.b2b': { en: 'Business services only (B2B)', ua: 'Послуги для бізнесу (B2B)' },
  'footer.alcohol18': { en: 'Alcohol services for 18+ only', ua: 'Послуги з алкоголем тільки для осіб 18+' },

  // SEO / Meta
  'meta.title': { en: 'TradeWay Solution — B2B Alcohol Logistics & Excise Labeling | Europe ↔ Ukraine', ua: 'TradeWay Solution — B2B Логістика Алкоголю та Акцизне Маркування | Європа ↔ Україна' },
  'meta.description': { en: 'B2B logistics for alcohol importers. Excise marking, bonded warehousing and cross-border freight between Europe and Ukraine. Get a free quote today.', ua: 'B2B логістика для імпортерів алкоголю. Акцизне маркування, митний склад та міжнародні перевезення між Європою та Україною. Отримайте безкоштовний розрахунок.' },

  // Excise Service Page
  'excise.page.title': { en: 'Excise Marking & Back-Labeling', ua: 'Акцизне Маркування та Контрэтикетирование' },
  'excise.page.desc': { en: 'Professional excise stamp application and back-label printing for alcohol importers. We handle the entire process at our bonded warehouse in Poland.', ua: 'Професійне нанесення акцизних марок та друк контретикеток для імпортерів алкоголю. Виконуємо весь процес на митному складі в Польщі.' },
  'excise.page.what.title': { en: 'What we do', ua: 'Що ми робимо' },
  'excise.page.what.1': { en: 'Printing of back-labels (ingredients, translation, compliance)', ua: 'Друк контретикеток (склад, переклад, відповідність)' },
  'excise.page.what.2': { en: 'Import processing of customer-provided excise stamps', ua: 'Оформлення імпорту наданих клієнтом акцизних марок' },
  'excise.page.what.3': { en: 'Precise application of excise stamps on every bottle', ua: 'Точне нанесення акцизних марок на кожну пляшку' },
  'excise.page.what.4': { en: 'Application of new 2026 DataMatrix digital excise codes', ua: 'Нанесення нових цифрових акцизних кодів DataMatrix 2026' },
  'excise.page.what.5': { en: 'Quality control and photo reporting', ua: 'Контроль якості та фотозвітність' },
  'excise.page.how.title': { en: 'How it works', ua: 'Як це працює' },
  'excise.page.how.1': { en: 'You export excise stamps to our warehouse in Poland', ua: 'Ви експортуєте акцизні марки на наш склад у Польщі' },
  'excise.page.how.2': { en: 'We process import documentation', ua: 'Ми оформлюємо імпортну документацію' },
  'excise.page.how.3': { en: 'We print and apply back-labels', ua: 'Друкуємо та наносимо контретикетки' },
  'excise.page.how.4': { en: 'We apply excise stamps on every bottle', ua: 'Наносимо акцизні марки на кожну пляшку' },
  'excise.page.how.5': { en: 'Cargo is ready for shipment to Ukraine', ua: 'Вантаж готовий до відправки в Україну' },
  'excise.page.pricing.title': { en: 'Pricing', ua: 'Ціна' },
  'excise.page.pricing.desc': { en: 'Individual calculation based on volume, packaging type and labeling requirements. Request a free quote.', ua: 'Індивідуальний розрахунок. Запросіть безкоштовний розрахунок.' },
  'excise.page.back': { en: '← Back to Home', ua: '← На головну' },

  // Bonded Warehouse Page
  'warehouse.page.title': { en: 'Bonded Warehousing & Logistics Services', ua: 'Митний Акцизний Склад та Складські Послуги' },
  'warehouse.page.desc': { en: 'Licensed excise bonded warehouse in Poland. Full range of warehouse services for alcohol importers with complete excise documentation support.', ua: 'Ліцензований акцизний митний склад у Польщі. Повний спектр складських послуг для імпортерів алкоголю з повним супроводом акцизної документації.' },
  'warehouse.page.services.title': { en: 'Our Services', ua: 'Наші послуги' },
  'warehouse.page.service.1': { en: 'Receiving goods at licensed excise bonded warehouse', ua: 'Приймання товару на ліцензований акцизний митний склад' },
  'warehouse.page.service.2': { en: 'Full excise documentation for alcohol goods (T1, T2, CMR, excise declarations)', ua: 'Повне акцизне документування алкогольних товарів (T1, T2, CMR, акцизні декларації)' },
  'warehouse.page.service.3': { en: 'Cargo consolidation — combine shipments from multiple European suppliers into one', ua: "Консолідація вантажів — об'єднання поставок від кількох європейських постачальників в одну" },
  'warehouse.page.service.4': { en: 'Cargo deconsolidation — split one shipment into multiple deliveries', ua: 'Розконсолідація вантажів — розподіл однієї поставки на кілька доставок' },
  'warehouse.page.service.5': { en: 'Transit and export documentation', ua: 'Оформлення транзитних та експортних документів' },
  'warehouse.page.service.6': { en: 'Palletizing and cargo handling', ua: 'Палетування та вантажні роботи' },
  'warehouse.page.service.7': { en: 'Loading and unloading operations', ua: 'Навантажувально-розвантажувальні роботи' },
  'warehouse.page.service.8': { en: 'Sorting and repackaging', ua: 'Сортування та переупаковка' },
  'warehouse.page.service.9': { en: 'Weighing and measuring', ua: 'Зважування та вимірювання' },
  'warehouse.page.service.10': { en: 'Excise stamp storage on behalf of client', ua: 'Зберігання акцизних марок клієнта' },
  'warehouse.page.service.11': { en: 'Photo and track reports for every operation', ua: 'Фото та трек-звіти по кожній операції' },
  'warehouse.page.pricing.desc': { en: 'Individual calculation based on volume, packaging type and service requirements. Request a free quote.', ua: 'Індивідуальний розрахунок залежно від обсягу, типу упаковки та вимог до послуг. Запросіть безкоштовний розрахунок.' },

  // Cross-Border Freight Page
  'freight.page.title': { en: 'Cross-Border Freight Europe ↔ Ukraine', ua: 'Міжнародні Перевезення Європа ↔ Україна' },
  'freight.page.desc': { en: 'Regular LTL and FTL shipments from any European country to Ukraine with full documentation support for excise goods.', ua: 'Регулярні LTL та FTL перевезення з будь-якої країни Європи в Україну з повним документальним супроводом акцизних товарів.' },
  'freight.page.service.1': { en: 'LTL and FTL transportation Europe ↔ Ukraine', ua: 'LTL та FTL перевезення Європа ↔ Україна' },
  'freight.page.service.2': { en: 'Full excise cargo documentation (CMR, T1/T2, transit declarations)', ua: 'Повний пакет документів для акцизних вантажів (CMR, T1/T2, транзитні декларації)' },
  'freight.page.service.3': { en: 'Import customs clearance at Ukrainian border', ua: 'Імпортне митне оформлення на кордоні України' },
  'freight.page.service.4': { en: 'Real-time cargo tracking and client notifications', ua: 'Відстеження вантажу та повідомлення клієнта в режимі реального часу' },
  'freight.page.service.5': { en: 'Last mile delivery to client\'s warehouse or address', ua: 'Доставка до складу або адреси клієнта' },
  'freight.page.pricing.desc': { en: 'Individual calculation based on route, volume and cargo type. Request a free quote.', ua: 'Індивідуальний розрахунок залежно від маршруту, обсягу та типу вантажу. Запросіть безкоштовний розрахунок.' },
  'freight.page.cta': { en: 'Get a Free Quote', ua: 'Отримати безкоштовний розрахунок' },

  // Image alt texts
  'alt.hero.video': { en: 'Logistics trucks on a European highway', ua: 'Логістичні вантажівки на європейській автомагістралі' },
  'alt.excise': { en: 'Excise stamp application with DataMatrix code on alcohol bottles', ua: 'Нанесення акцизної марки з кодом DataMatrix на пляшки з алкоголем' },
  'alt.warehouse': { en: 'Bonded warehouse with palletized cargo in Europe', ua: 'Митний склад з палетизованим вантажем у Європі' },
  'alt.freight': { en: 'Cross-border freight truck transporting excise goods', ua: 'Вантажівка міжнародного перевезення підакцизних товарів' },
  'alt.map': { en: 'Logistics corridor map: Dublin to Warsaw to Kyiv', ua: 'Карта логістичного коридору: Дублін — Варшава — Київ' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ua');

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
