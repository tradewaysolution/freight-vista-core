import React, { useEffect, useRef, useState } from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const LogisticsMap: React.FC = () => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const hubs = [
    { name: 'Dublin', flag: '🇮🇪', desc: 'Origin Hub' },
    { name: 'Warsaw / Poznań', flag: '🇵🇱', desc: 'Excise & Labeling' },
    { name: 'Kyiv / Lviv', flag: '🇺🇦', desc: 'Destination' },
  ];

  return (
    <section id="map" ref={sectionRef} className="section-padding bg-navy text-white">
      <div className="container-tight">
        <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            <MapPin className="inline h-4 w-4 mr-1" />
            {t('map.title')}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            {t('map.subtitle')}
          </h2>
        </div>

        {/* Visual Corridor */}
        <div className={`flex flex-col md:flex-row items-center justify-center gap-6 md:gap-4 transition-all duration-700 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {hubs.map((hub, index) => (
            <React.Fragment key={hub.name}>
              <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm min-w-[200px]">
                <span className="text-4xl">{hub.flag}</span>
                <h3 className="text-xl font-bold">{hub.name}</h3>
                <span className="text-sm text-white/60">{hub.desc}</span>
              </div>
              {index < hubs.length - 1 && (
                <div className="hidden md:flex items-center">
                  <div className="w-16 h-0.5 bg-primary/50" />
                  <ArrowRight className="h-6 w-6 text-primary mx-1" />
                  <div className="w-16 h-0.5 bg-primary/50" />
                </div>
              )}
              {index < hubs.length - 1 && (
                <div className="md:hidden flex flex-col items-center">
                  <div className="h-6 w-0.5 bg-primary/50" />
                  <ArrowRight className="h-5 w-5 text-primary rotate-90" />
                  <div className="h-6 w-0.5 bg-primary/50" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Partner Portal CTA */}
        <div className={`mt-16 text-center transition-all duration-700 delay-400 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-block p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm max-w-lg">
            <h3 className="text-xl font-bold mb-3">{t('portal.title')}</h3>
            <p className="text-white/70 mb-6 text-sm leading-relaxed">
              {t('portal.desc')}
            </p>
            <button className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors shadow-glow">
              {t('portal.login')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogisticsMap;
