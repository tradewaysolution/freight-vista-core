import React from 'react';
import logoAsset from '@/assets/tradeway-logo.png.asset.json';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

const Logo: React.FC<LogoProps> = ({ className = '', variant = 'dark' }) => {
  return (
    <img
      src={logoAsset.url}
      alt="TradeWay Solution"
      className={`h-9 w-auto ${variant === 'light' ? 'brightness-0 invert' : ''} ${className}`}
      loading="eager"
      decoding="async"
    />
  );
};

export default Logo;
