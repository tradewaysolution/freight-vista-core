import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from './ui/button';
import bottleShipmentImage from '@/assets/hero/bottle-shipment.webp.asset.json';
import bottlingLineImage from '@/assets/hero/bottling-line.webp.asset.json';
import wineStorageImage from '@/assets/hero/wine-storage.webp.asset.json';

const assetUrl = (path: string) => `https://tradewaysolution.com${path}`;

const heroSlides = [
  {
    src: assetUrl(bottleShipmentImage.url),
    alt: 'Палета з алкогольними пляшками під час складського завантаження',
    position: 'hero-slide-left',
  },
  {
    src: assetUrl(bottlingLineImage.url),
    alt: 'Алкогольні пляшки на виробничій лінії перед відправленням',
    position: 'hero-slide-center',
  },
  {
    src: assetUrl(wineStorageImage.url),
    alt: 'Пляшки вина на складському зберіганні',
    position: 'hero-slide-center',
  },
];

const Hero: React.FC = () => {
  const { t, language } = useLanguage();

  // Dynamic document title & meta description based on language
  React.useEffect(() => {
    document.title = t('meta.title');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t('meta.title'));
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t('meta.description'));
    document.documentElement.lang = language === 'ua' ? 'uk' : 'en';
  }, [language, t]);

  const scrollToQuote = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Slideshow Background */}
      <div className="absolute inset-0 z-0">
        {heroSlides.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`hero-slide ${slide.position}`}
            loading={index === 0 ? 'eager' : 'lazy'}
            fetchPriority={index === 0 ? 'high' : 'low'}
            decoding="async"
          />
        ))}
        <div className="absolute inset-0 bg-black/50" />
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container-tight text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 animate-fade-up">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-white/90 font-medium">
              {t('hero.badge')}
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6 animate-fade-up delay-100">
            {t('hero.title')}
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 animate-fade-up delay-200">
            {t('hero.subtitle')}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up delay-300">
            <Button
              size="lg"
              onClick={scrollToQuote}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg shadow-glow group"
            >
              {t('hero.cta')}
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={scrollToServices}
              className="border-white/30 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm px-8 py-6 text-lg"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              {t('hero.cta.secondary')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
