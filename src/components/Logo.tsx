import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

const Logo: React.FC<LogoProps> = ({ className = '', variant = 'dark' }) => {
  const textColor = variant === 'light' ? 'fill-white' : 'fill-foreground';
  const accentColor = 'fill-primary';

  return (
    <svg
      viewBox="0 0 240 40"
      className={`h-8 w-auto ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Geometric Icon - Abstract Path/Arrow */}
      <g>
        {/* Globe/Path circle */}
        <circle
          cx="20"
          cy="20"
          r="16"
          fill="none"
          stroke="hsl(217, 91%, 60%)"
          strokeWidth="2"
          opacity="0.3"
        />
        {/* Arrow/Path element */}
        <path
          d="M8 20 L20 8 L32 20 L20 14 Z"
          className={accentColor}
        />
        <path
          d="M12 24 L20 32 L28 24 L20 28 Z"
          className={accentColor}
          opacity="0.6"
        />
        {/* Center dot */}
        <circle cx="20" cy="20" r="3" className={accentColor} />
      </g>

      {/* Text: TradeWay */}
      <text
        x="46"
        y="26"
        className={textColor}
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '18px',
          fontWeight: 700,
          letterSpacing: '-0.02em',
        }}
      >
        TradeWay
      </text>

      {/* Text: Solution */}
      <text
        x="142"
        y="26"
        className="fill-primary"
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '18px',
          fontWeight: 300,
          letterSpacing: '-0.02em',
        }}
      >
        Solution
      </text>
    </svg>
  );
};

export default Logo;
