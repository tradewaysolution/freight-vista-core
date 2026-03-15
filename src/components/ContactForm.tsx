import React, { useState, useRef, useEffect } from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { useToast } from '@/hooks/use-toast';

const ContactForm: React.FC = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const [formData, setFormData] = useState({
    company: '',
    email: '',
    phone: '',
    from: '',
    to: '',
    cargo: '',
    weight: '',
    excise: false,
    message: '',
  });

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!formData.company.trim() || !formData.email.trim() || !formData.phone.trim()) {
      toast({
        title: language === 'ua' ? 'Помилка' : 'Error',
        description: language === 'ua' ? 'Будь ласка, заповніть обов\'язкові поля' : 'Please fill in required fields',
        variant: 'destructive',
      });
      setIsSubmitting(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: language === 'ua' ? 'Помилка' : 'Error',
        description: language === 'ua' ? 'Невірний формат email' : 'Invalid email format',
        variant: 'destructive',
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('https://formspree.io/f/xeerlrad', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({
          company: '',
          email: '',
          phone: '',
          from: '',
          to: '',
          cargo: '',
          weight: '',
          excise: false,
          message: '',
        });
        navigate('/thank-you');
      } else {
        toast({
          title: language === 'ua' ? 'Помилка' : 'Error',
          description: language === 'ua' ? 'Не вдалося надіслати. Спробуйте ще раз.' : 'Submission failed. Please try again.',
          variant: 'destructive',
        });
      }
    } catch {
      toast({
        title: language === 'ua' ? 'Помилка' : 'Error',
        description: language === 'ua' ? 'Помилка мережі. Спробуйте ще раз.' : 'Network error. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="section-padding bg-background">
      <div className="container-tight">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              {language === 'ua' ? 'Розрахунок логістики' : 'Logistics Quote'}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              {t('contact.title')}
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              {t('contact.subtitle')}
            </p>

            <div className="space-y-4">
              {[
                language === 'ua' ? 'Акцизне маркування з DataMatrix 2026' : 'Excise marking with 2026 DataMatrix codes',
                language === 'ua' ? 'Митне складування в Європі та Польщі' : 'Bonded warehousing in Europe and Poland',
                language === 'ua' ? 'Виділені маршрути Європа — Польща — Україна' : 'Dedicated routes Europe — Poland — Ukraine',
                language === 'ua' ? 'Повна документальна підтримка' : 'Full documentation support',
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 shadow-lg border border-border">
              <div className="grid gap-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="company" className="text-foreground mb-2 block">
                      {t('contact.name')} *
                    </Label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder={language === 'ua' ? 'Ваша компанія' : 'Your company'}
                      className="bg-background"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-foreground mb-2 block">
                      {t('contact.email')} *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="email@company.com"
                      className="bg-background"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="phone" className="text-foreground mb-2 block">
                    {t('contact.phone')} *
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+353... / +380..."
                    className="bg-background"
                    required
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="from" className="text-foreground mb-2 block">
                      {t('contact.from')}
                    </Label>
                    <Input
                      id="from"
                      name="from"
                      value={formData.from}
                      onChange={handleInputChange}
                      placeholder={language === 'ua' ? 'Європа, Дублін' : 'Europe, Dublin'}
                      className="bg-background"
                    />
                  </div>
                  <div>
                    <Label htmlFor="to" className="text-foreground mb-2 block">
                      {t('contact.to')}
                    </Label>
                    <Input
                      id="to"
                      name="to"
                      value={formData.to}
                      onChange={handleInputChange}
                      placeholder={language === 'ua' ? 'Україна, Київ' : 'Ukraine, Kyiv'}
                      className="bg-background"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="cargo" className="text-foreground mb-2 block">
                      {t('contact.cargo')}
                    </Label>
                    <Input
                      id="cargo"
                      name="cargo"
                      value={formData.cargo}
                      onChange={handleInputChange}
                      placeholder={language === 'ua' ? 'Віскі, лікери...' : 'Whiskey, liqueurs...'}
                      className="bg-background"
                    />
                  </div>
                  <div>
                    <Label htmlFor="weight" className="text-foreground mb-2 block">
                      {t('contact.weight')}
                    </Label>
                    <Input
                      id="weight"
                      name="weight"
                      value={formData.weight}
                      onChange={handleInputChange}
                      placeholder={language === 'ua' ? '33 палети / 500 ящиків' : '33 pallets / 500 cases'}
                      className="bg-background"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Checkbox
                    id="excise"
                    checked={formData.excise}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, excise: checked === true }))}
                  />
                  <Label htmlFor="excise" className="text-foreground cursor-pointer">
                    {t('contact.excise')}
                  </Label>
                </div>

                <div>
                  <Label htmlFor="message" className="text-foreground mb-2 block">
                    {t('contact.message')}
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder={language === 'ua' ? 'Додаткова інформація...' : 'Additional information...'}
                    className="bg-background min-h-[100px]"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-lg shadow-glow group"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      {language === 'ua' ? 'Надсилання...' : 'Sending...'}
                    </span>
                  ) : (
                    <>
                      {t('contact.submit')}
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
