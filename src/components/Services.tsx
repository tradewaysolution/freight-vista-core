import React, { useEffect, useRef, useState } from 'react';
import { Truck, Warehouse, FileCheck, Stamp, Wine, ArrowRight } from 'lucide-react';
import exciseStampingImage from '@/assets/excise-stamping-service.jpg';
import { useLanguage } from '@/contexts/LanguageContext';

interface ServiceCardProps {
  icon: React.ReactNode;
  titleKey: string;
  descKey: string;
  image: string;
  altText: string;
  delay: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, titleKey, descKey, image, altText, delay }) => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`group relative overflow-hidden rounded-2xl bg-card border border-border hover-lift cursor-pointer transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Image with lazy loading */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={image}
          alt={altText}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/40 to-transparent" />
        
        {/* Icon Badge */}
        <div className="absolute top-4 left-4 p-3 rounded-xl bg-primary/90 text-primary-foreground backdrop-blur-sm shadow-glow">
          {icon}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
          {t(titleKey)}
        </h3>
        <p className="text-muted-foreground leading-relaxed mb-4">
          {t(descKey)}
        </p>
        <div className="flex items-center text-primary font-medium group-hover:gap-3 transition-all">
          <span className="text-sm">{t('hero.cta.secondary')}</span>
          <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
        </div>
      </div>

      {/* Hover accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </div>
  );
};

const Services: React.FC = () => {
  const { t, language } = useLanguage();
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

  // Only road freight, warehouse, customs, excise stamping, and alcohol logistics
  const services = [
    {
      icon: <Truck className="h-6 w-6" />,
      titleKey: 'services.road.title',
      descKey: 'services.road.desc',
      image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
      altText: language === 'ua' ? 'FTL LTL доставка Україна Європа' : 'FTL LTL freight forwarding Ukraine Europe',
    },
    {
      icon: <Wine className="h-6 w-6" />,
      titleKey: 'services.alcohol.title',
      descKey: 'services.alcohol.desc',
      image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=800&q=80',
      altText: language === 'ua' ? 'доставка алкоголю Ірландія Україна' : 'alcohol logistics Ireland Ukraine',
    },
    {
      icon: <Stamp className="h-6 w-6" />,
      titleKey: 'services.excise.title',
      descKey: 'services.excise.desc',
      image: exciseStampingImage,
      altText: language === 'ua' ? 'проклейка акцизних марок Польща' : 'excise stamping Poland alcohol',
    },
    {
      icon: <Warehouse className="h-6 w-6" />,
      titleKey: 'services.warehouse.title',
      descKey: 'services.warehouse.desc',
      image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=80',
      altText: language === 'ua' ? 'складські послуги Польща Україна' : 'warehousing services Poland Ukraine',
    },
    {
      icon: <FileCheck className="h-6 w-6" />,
      titleKey: 'services.customs.title',
      descKey: 'services.customs.desc',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
      altText: language === 'ua' ? 'митне оформлення Україна Європа' : 'customs clearance Ukraine Europe',
    },
  ];

  return (
    <section id="services" ref={sectionRef} className="section-padding bg-secondary/30">
      <div className="container-tight">
        {/* Section Header */}
        <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            {t('nav.services')}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t('services.title')}
          </h2>
          <p className="text-muted-foreground text-lg">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={service.titleKey}
              {...service}
              delay={index * 150}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
