import React, { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const LogisticsMap: React.FC = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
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

        {/* Stylized SVG Route Map */}
        <div className={`transition-all duration-700 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <svg
            viewBox="0 0 900 420"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full max-w-4xl mx-auto"
            aria-label="Logistics corridor map: Dublin to Warsaw to Kyiv"
          >
            {/* Simplified Europe outline */}
            <path
              d="M120 280 C130 250, 140 220, 160 200 C180 180, 200 170, 220 165
                 C240 160, 280 155, 320 150 C360 145, 400 140, 440 135
                 C480 130, 520 125, 560 130 C600 135, 640 145, 680 160
                 C720 175, 740 190, 750 210 C760 230, 755 250, 745 270
                 C735 290, 720 300, 700 310 C680 320, 650 325, 620 320
                 C590 315, 560 310, 530 315 C500 320, 470 330, 440 335
                 C410 340, 380 338, 350 330 C320 322, 290 310, 260 300
                 C230 290, 200 285, 170 285 C150 285, 135 283, 120 280Z"
              fill="hsl(var(--primary) / 0.06)"
              stroke="hsl(var(--primary) / 0.2)"
              strokeWidth="1.5"
            />

            {/* Route line: Dublin → Warsaw → Kyiv */}
            <path
              d="M150 230 C250 210, 350 180, 470 175 C550 172, 620 185, 720 200"
              stroke="hsl(var(--primary))"
              strokeWidth="3"
              strokeDasharray={isVisible ? "0" : "1000"}
              strokeDashoffset={isVisible ? "0" : "1000"}
              style={{ transition: 'stroke-dasharray 2s ease, stroke-dashoffset 2s ease' }}
              fill="none"
            />

            {/* Animated flow dots */}
            {isVisible && (
              <>
                <circle r="4" fill="hsl(var(--primary))" opacity="0.7">
                  <animateMotion
                    dur="4s"
                    repeatCount="indefinite"
                    path="M150 230 C250 210, 350 180, 470 175 C550 172, 620 185, 720 200"
                  />
                </circle>
                <circle r="4" fill="hsl(var(--primary))" opacity="0.5">
                  <animateMotion
                    dur="4s"
                    repeatCount="indefinite"
                    begin="2s"
                    path="M150 230 C250 210, 350 180, 470 175 C550 172, 620 185, 720 200"
                  />
                </circle>
              </>
            )}

            {/* Arrow markers along route */}
            <polygon points="370,188 380,185 370,182" fill="hsl(var(--primary))" opacity="0.6" />
            <polygon points="590,178 600,180 590,183" fill="hsl(var(--primary))" opacity="0.6" />

            {/* ── Dublin Hub ── */}
            <circle cx="150" cy="230" r="22" fill="hsl(var(--primary) / 0.15)" stroke="hsl(var(--primary))" strokeWidth="2" />
            <circle cx="150" cy="230" r="8" fill="hsl(var(--primary))" />
            {isVisible && (
              <circle cx="150" cy="230" r="22" stroke="hsl(var(--primary))" strokeWidth="1" fill="none" opacity="0.5">
                <animate attributeName="r" from="22" to="36" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.5" to="0" dur="2s" repeatCount="indefinite" />
              </circle>
            )}
            <text x="150" y="270" textAnchor="middle" fill="white" fontSize="15" fontWeight="700">Dublin</text>
            <text x="150" y="288" textAnchor="middle" fill="hsl(var(--primary))" fontSize="11" fontWeight="500">Europe 🇪🇺</text>
            <text x="150" y="304" textAnchor="middle" fill="white" opacity="0.5" fontSize="10">Origin Hub</text>

            {/* ── Warsaw Hub ── */}
            <circle cx="470" cy="175" r="22" fill="hsl(var(--primary) / 0.15)" stroke="hsl(var(--primary))" strokeWidth="2" />
            <circle cx="470" cy="175" r="8" fill="hsl(var(--primary))" />
            {isVisible && (
              <circle cx="470" cy="175" r="22" stroke="hsl(var(--primary))" strokeWidth="1" fill="none" opacity="0.5">
                <animate attributeName="r" from="22" to="36" dur="2s" repeatCount="indefinite" begin="0.5s" />
                <animate attributeName="opacity" from="0.5" to="0" dur="2s" repeatCount="indefinite" begin="0.5s" />
              </circle>
            )}
            <text x="470" y="215" textAnchor="middle" fill="white" fontSize="15" fontWeight="700">Warsaw</text>
            <text x="470" y="233" textAnchor="middle" fill="hsl(var(--primary))" fontSize="11" fontWeight="500">Poland 🇵🇱</text>
            <text x="470" y="249" textAnchor="middle" fill="white" opacity="0.5" fontSize="10">Excise &amp; Labeling</text>

            {/* ── Kyiv Hub ── */}
            <circle cx="720" cy="200" r="22" fill="hsl(var(--primary) / 0.15)" stroke="hsl(var(--primary))" strokeWidth="2" />
            <circle cx="720" cy="200" r="8" fill="hsl(var(--primary))" />
            {isVisible && (
              <circle cx="720" cy="200" r="22" stroke="hsl(var(--primary))" strokeWidth="1" fill="none" opacity="0.5">
                <animate attributeName="r" from="22" to="36" dur="2s" repeatCount="indefinite" begin="1s" />
                <animate attributeName="opacity" from="0.5" to="0" dur="2s" repeatCount="indefinite" begin="1s" />
              </circle>
            )}
            <text x="720" y="240" textAnchor="middle" fill="white" fontSize="15" fontWeight="700">Kyiv</text>
            <text x="720" y="258" textAnchor="middle" fill="hsl(var(--primary))" fontSize="11" fontWeight="500">Ukraine 🇺🇦</text>
            <text x="720" y="274" textAnchor="middle" fill="white" opacity="0.5" fontSize="10">Destination</text>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default LogisticsMap;
