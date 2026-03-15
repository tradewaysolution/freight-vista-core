import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Technology from '@/components/Technology';
import Clients from '@/components/Clients';
import LogisticsMap from '@/components/LogisticsMap';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';
import FloatingContactButtons from '@/components/FloatingContactButtons';

const Index: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <Technology />
        <Clients />
        <LogisticsMap />
        <ContactForm />
      </main>
      <Footer />
      <FloatingContactButtons />
    </div>
  );
};

export default Index;
