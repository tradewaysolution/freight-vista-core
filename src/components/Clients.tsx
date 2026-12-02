import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

// Import client logos
import distil9Logo from '@/assets/clients/distil9-logo.png';
import zielinskiRozenLogo from '@/assets/clients/zielinski-rozen-logo.png';
import staritskyLevitskyLogo from '@/assets/clients/staritsky-levitsky-logo.png';
import clubMateLogo from '@/assets/clients/club-mate-logo.png';
import mcconnellsLogo from '@/assets/clients/mcconnells-logo.jpg';
import fercullenLogo from '@/assets/clients/fercullen-logo.jpg';
import wostokLogo from '@/assets/clients/wostok-logo.png';
import gospelWhiskeyLogo from '@/assets/clients/the-gospel-whiskey-logo.jpg';
import nortonLogoAsset from '@/assets/clients/norton-logo.png.asset.json';



interface Client {
  name: string;
  logo: string;
}

const clients: Client[] = [
  { name: 'Distil 9', logo: distil9Logo },
  { name: 'Zielinski & Rozen', logo: zielinskiRozenLogo },
  { name: 'Staritsky & Levitsky', logo: staritskyLevitskyLogo },
  { name: 'Club Mate', logo: clubMateLogo },
  { name: "McConnell's Irish Whisky", logo: mcconnellsLogo },
  { name: 'Fercullen Irish Whiskey', logo: fercullenLogo },
  { name: 'Wostok', logo: wostokLogo },
  { name: 'The Gospel Whiskey', logo: gospelWhiskeyLogo },
  { name: 'Bodega Norton', logo: nortonLogoAsset.url },

];

const Clients: React.FC = () => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const autoplayPlugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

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

  return (
    <section
      id="clients"
      ref={sectionRef}
      className="section-padding bg-background"
    >
      <div className="container-tight">
        {/* Section Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            {t('clients.label')}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t('clients.title')}
          </h2>
          <p className="text-muted-foreground text-lg">
            {t('clients.subtitle')}
          </p>
        </div>

        {/* Client Logos Carousel */}
        <div
          className={`transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            plugins={[autoplayPlugin.current]}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent className="-ml-4">
              {clients.map((client, index) => (
                <CarouselItem
                  key={index}
                  className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4"
                >
                  <div className="group flex items-center justify-center h-44 p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-36 h-24 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                        <img
                          src={client.logo}
                          alt={client.name}
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
                      <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors text-center">
                        {client.name}
                      </span>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default Clients;
