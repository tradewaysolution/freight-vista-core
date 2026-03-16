import React, { useEffect, useRef, useState } from 'react';
import { ScanLine, Camera, TrendingUp, Shield, Headset } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface TechFeature {
  icon: React.ReactNode;
  titleKey: string;
  descKey: string;
}

const Technology: React.FC = () => {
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

  const features: TechFeature[] = [
    {
      icon: <ScanLine className="h-8 w-8" />,
      titleKey: 'tech.digital.title',
      descKey: 'tech.digital.desc',
    },
    {
      icon: <Camera className="h-8 w-8" />,
      titleKey: 'tech.inventory.title',
      descKey: 'tech.inventory.desc',
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      titleKey: 'tech.scale.title',
      descKey: 'tech.scale.desc',
    },
    {
      icon: <Shield className="h-8 w-8" />,
      titleKey: 'tech.insurance.title',
      descKey: 'tech.insurance.desc',
    },
    {
      icon: <Headset className="h-8 w-8" />,
      titleKey: 'tech.support.title',
      descKey: 'tech.support.desc',
    },
  ];

  return (
    <section id="technology" ref={sectionRef} className="section-padding bg-background">
      <div className="container-tight">
        <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            {t('nav.technology')}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t('tech.title')}
          </h2>
          <p className="text-muted-foreground text-lg">
            {t('tech.subtitle')}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.titleKey}
              className={`relative p-8 rounded-2xl bg-card border border-border hover-lift transition-all duration-500 text-center ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="inline-flex items-center justify-center p-4 rounded-xl bg-primary/10 text-primary mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {t(feature.titleKey)}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t(feature.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technology;
