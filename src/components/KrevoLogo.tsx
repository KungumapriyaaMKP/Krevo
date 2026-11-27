import React from 'react';
import { KREVO_LOGO_PARTS, pointsToSvgPolygon } from '../data/logoGeometry';

interface KrevoLogoMarkProps {
  className?: string;
  variant?: 'dark' | 'light';
}

export const KrevoLogoMark: React.FC<KrevoLogoMarkProps> = ({
  className = 'w-9 h-9',
  variant = 'dark',
}) => {
  const primaryFill = variant === 'dark' ? '#F4F1EC' : '#1A1819';
  const orangeFill = '#DF542B';

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Krevo Media emblem"
    >
      {KREVO_LOGO_PARTS.map((part) => (
        <polygon
          key={part.id}
          points={pointsToSvgPolygon(part.points)}
          fill={part.role === 'orange' ? orangeFill : primaryFill}
        />
      ))}
    </svg>
  );
};

interface KrevoWordmarkProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export const KrevoLockup: React.FC<KrevoWordmarkProps> = ({
  variant = 'dark',
  size = 'md',
  showSubtitle = false,
}) => {
  const markSizes = {
    sm: 'w-8 h-8',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
  };
  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-xl',
  };

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <KrevoLogoMark className={markSizes[size]} variant={variant} />
      <div className="flex flex-col leading-none">
        <div
          className={`font-display font-bold tracking-tight uppercase ${textSizes[size]} flex items-baseline gap-1.5`}
        >
          <span className={variant === 'dark' ? 'text-[#F4F1EC]' : 'text-[#1A1819]'}>KREVO</span>
          <span className="text-[#DF542B]">MEDIA</span>
        </div>
        {showSubtitle && (
          <span
            className={`font-mono text-[10px] font-medium tracking-[0.18em] uppercase mt-1 ${
              variant === 'dark' ? 'text-[#9B958E]' : 'text-[#5A5550]'
            }`}
          >
            Digital Marketing Agency
          </span>
        )}
      </div>
    </div>
  );
};
