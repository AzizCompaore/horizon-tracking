import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'icon' | 'white';
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'full',
  size = 'md',
}) => {
  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 44 : 36;

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`} id="brand-logo">
      {/* Exact SVG recreation of the Horizon Tracking symbol: Green circular pin with blue/orange arrows */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0 drop-shadow-sm"
      >
        {/* Main circular loop - vibrant emerald green */}
        <circle
          cx="48"
          cy="42"
          r="30"
          stroke="#10B981"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray="140 50"
          transform="rotate(-15 48 42)"
        />
        {/* Blue horizontal dynamic bars / tracking waves */}
        <path
          d="M20 54H52"
          stroke="#0F172A"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M28 66H48"
          stroke="#1E3A8A"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Central sharp pin pointing downward into green loop */}
        <path
          d="M48 24V64"
          stroke="#0F172A"
          strokeWidth="8"
          strokeLinecap="round"
        />
        {/* Forward orange velocity arrow pointing right */}
        <path
          d="M42 54L68 54M68 54L56 42M68 54L56 66"
          stroke="#F97316"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Small orange accent dot/head */}
        <circle cx="75" cy="54" r="3.5" fill="#F97316" />
      </svg>

      {variant !== 'icon' && (
        <div className="flex flex-col text-left leading-tight">
          <div className="flex items-baseline gap-1">
            <span
              className={`font-bold tracking-tight ${
                variant === 'white' ? 'text-white' : 'text-slate-900 dark:text-white'
              } ${size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl'}`}
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Horizon<span className="text-emerald-600 dark:text-emerald-400"> Tracking</span>
            </span>
          </div>
          <span
            className={`font-medium tracking-wide uppercase ${
              variant === 'white' ? 'text-emerald-300' : 'text-slate-500 dark:text-slate-400'
            } ${size === 'sm' ? 'text-[9px]' : 'text-[10px]'}`}
          >
            Gestion de flotte & suivi en temps réel • CI
          </span>
        </div>
      )}
    </div>
  );
};
