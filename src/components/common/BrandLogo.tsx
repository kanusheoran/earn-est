import React from 'react';
import { Link } from 'react-router-dom';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  linkTo?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  showTagline = false,
  linkTo = '/',
}) => {
  const iconSizes = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-lg',
    lg: 'w-12 h-12 text-xl',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-base',
    lg: 'text-xl',
  };

  const content = (
    <div className={`flex items-center gap-3 group ${className}`}>
      {/* Unified Brand Mark matching Landing Page */}
      <div
        className={`${iconSizes[size]} rounded-xl bg-[#0F172A] text-white flex items-center justify-center font-display font-extrabold tracking-tighter shadow-sm group-hover:scale-105 transition-transform duration-200 shrink-0`}
      >
        E<span className="text-[#FF3366]">.</span>
      </div>

      <div className="flex flex-col">
        <span
          className={`font-display font-extrabold tracking-tight text-[#0F172A] leading-tight ${textSizes[size]}`}
        >
          Earnest
        </span>
        {showTagline && (
          <span className="text-[11px] font-sans font-medium text-slate-500 tracking-wide">
            University Micro-Work Platform
          </span>
        )}
      </div>
    </div>
  );

  if (linkTo) {
    return (
      <Link
        to={linkTo}
        className="inline-flex focus:outline-none focus:ring-2 focus:ring-[#FF3366]/40 rounded-xl"
      >
        {content}
      </Link>
    );
  }

  return content;
};
