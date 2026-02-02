import React, { useState } from 'react';
import { MessageCircle, Phone, X, Send } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const PHONE_NUMBER = '380441234567'; // Replace with actual phone number

const FloatingContactButtons: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language } = useLanguage();

  const contactOptions = [
    {
      name: 'WhatsApp',
      icon: <MessageCircle className="h-5 w-5" />,
      href: `https://wa.me/${PHONE_NUMBER}`,
      color: 'bg-green-500 hover:bg-green-600',
      label: language === 'ua' ? 'Написати в WhatsApp' : 'Message on WhatsApp',
    },
    {
      name: 'Viber',
      icon: <Phone className="h-5 w-5" />,
      href: `viber://chat?number=%2B${PHONE_NUMBER}`,
      color: 'bg-purple-500 hover:bg-purple-600',
      label: language === 'ua' ? 'Написати в Viber' : 'Message on Viber',
    },
    {
      name: 'Telegram',
      icon: <Send className="h-5 w-5" />,
      href: `https://t.me/+${PHONE_NUMBER}`,
      color: 'bg-blue-500 hover:bg-blue-600',
      label: language === 'ua' ? 'Написати в Telegram' : 'Message on Telegram',
    },
    {
      name: 'Phone',
      icon: <Phone className="h-5 w-5" />,
      href: `tel:+${PHONE_NUMBER}`,
      color: 'bg-primary hover:bg-primary/90',
      label: language === 'ua' ? 'Зателефонувати' : 'Call us',
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Contact options */}
      <div className={`flex flex-col gap-2 transition-all duration-300 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
        {contactOptions.map((option) => (
          <a
            key={option.name}
            href={option.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-3 px-4 py-3 rounded-full text-white shadow-lg transition-all duration-200 ${option.color}`}
            title={option.label}
          >
            {option.icon}
            <span className="text-sm font-medium whitespace-nowrap">{option.name}</span>
          </a>
        ))}
      </div>

      {/* Main toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`p-4 rounded-full text-white shadow-lg transition-all duration-300 ${
          isOpen ? 'bg-muted-foreground rotate-180' : 'bg-green-500 hover:bg-green-600 animate-pulse'
        }`}
        aria-label={language === 'ua' ? 'Відкрити контакти' : 'Open contacts'}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
};

export default FloatingContactButtons;
