import React from 'react';
import { CheckCircle, ArrowLeft, MessageCircle, Send, Phone } from 'lucide-react';
import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const PHONE_NUMBER = '380951473131';

const ThankYouContent: React.FC = () => {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center section-padding pt-32">
        <div className="container-tight max-w-2xl text-center">
          <div className="bg-card rounded-2xl p-12 shadow-lg border border-border">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-primary/10">
                <CheckCircle className="h-16 w-16 text-primary" />
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {language === 'ua' ? 'Дякуємо за ваш запит!' : 'Thank You for Your Request!'}
            </h1>

            <p className="text-muted-foreground text-lg mb-8">
              {language === 'ua'
                ? 'Ми отримали вашу заявку та зв\'яжемося з вами протягом 24 годин. Наша команда підготує індивідуальну пропозицію для вашого бізнесу.'
                : 'We have received your inquiry and will get back to you within 24 hours. Our team will prepare a tailored proposal for your business.'}
            </p>

            <div className="border-t border-border pt-6 mb-8">
              <p className="text-sm text-muted-foreground mb-4">
                {language === 'ua' ? 'Зв\'яжіться з нами швидше:' : 'Reach us faster:'}
              </p>
              <div className="flex items-center justify-center gap-3">
                <a
                  href={`https://wa.me/${PHONE_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/10 text-green-600 hover:bg-green-500/20 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={`https://t.me/+${PHONE_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-500/10 text-blue-600 hover:bg-blue-500/20 transition-colors"
                >
                  <Send className="h-4 w-4" />
                  Telegram
                </a>
                <a
                  href={`tel:+${PHONE_NUMBER}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  +380 95 147 3131
                </a>
              </div>
            </div>

            <Button asChild variant="outline" size="lg">
              <a href="/" className="inline-flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                {language === 'ua' ? 'Повернутися на головну' : 'Back to Homepage'}
              </a>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

const ThankYou: React.FC = () => (
  <LanguageProvider>
    <ThankYouContent />
  </LanguageProvider>
);

export default ThankYou;
