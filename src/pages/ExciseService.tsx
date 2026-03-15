import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';
import { Stamp, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import exciseImage from '@/assets/excise-stamping-service.jpg';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const ExciseServiceContent: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const whatWeDo = [
    'excise.page.what.1',
    'excise.page.what.2',
    'excise.page.what.3',
    'excise.page.what.4',
    'excise.page.what.5',
  ];

  const howItWorks = [
    'excise.page.how.1',
    'excise.page.how.2',
    'excise.page.how.3',
    'excise.page.how.4',
    'excise.page.how.5',
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container-tight max-w-4xl mx-auto px-4">
          <button
            onClick={() => navigate('/')}
            className="text-primary font-medium mb-8 inline-block hover:underline"
          >
            {t('excise.page.back')}
          </button>

          <div className="relative rounded-2xl overflow-hidden mb-10 h-64 md:h-80">
            <img
              src={exciseImage}
              alt={t('alt.excise')}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
            <div className="absolute bottom-6 left-6 flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary text-primary-foreground shadow-glow">
                <Stamp className="h-7 w-7" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                {t('excise.page.title')}
              </h1>
            </div>
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed mb-12">
            {t('excise.page.desc')}
          </p>

          {/* What we do */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">{t('excise.page.what.title')}</h2>
            <ul className="space-y-4">
              {whatWeDo.map((key) => (
                <li key={key} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">{t(key)}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* How it works */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">{t('excise.page.how.title')}</h2>
            <ol className="space-y-4">
              {howItWorks.map((key, i) => (
                <li key={key} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    {i + 1}
                  </span>
                  <span className="text-foreground pt-1">{t(key)}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Pricing */}
          <section className="rounded-2xl bg-secondary/30 border border-border p-8 mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-3">{t('excise.page.pricing.title')}</h2>
            <p className="text-muted-foreground mb-6">{t('excise.page.pricing.desc')}</p>
            <Button className="shadow-glow font-bold" asChild>
              <a href="/#contact">
                {t('hero.cta')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

const ExciseService: React.FC = () => (
  <LanguageProvider>
    <ExciseServiceContent />
  </LanguageProvider>
);

export default ExciseService;
