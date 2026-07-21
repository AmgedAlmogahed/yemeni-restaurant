'use client';

import React from 'react';
import Link from 'next/link';

interface LogoProps {
  variant?: 'light' | 'dark' | 'color';
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'color',
  size = 'md',
  showText = true,
  className = ''
}) => {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-11',
    lg: 'h-16'
  };

  const badgeSize = {
    sm: 36,
    md: 48,
    lg: 64
  }[size];

  const textColors = {
    color: {
      arabic: 'text-burgundy dark:text-cream',
      english: 'text-coffee dark:text-sand'
    },
    light: {
      arabic: 'text-white',
      english: 'text-cream'
    },
    dark: {
      arabic: 'text-charcoal',
      english: 'text-burgundy'
    }
  }[variant];

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-lg p-1 transition-transform active:scale-95 ${className}`}
      aria-label="Yemeni Restaurant - Home"
    >
      {/* Emblem SVG */}
      <div className={`relative flex-shrink-0 ${sizeClasses[size]}`} style={{ width: badgeSize, height: badgeSize }}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-sm transition-transform duration-300 group-hover:rotate-6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer circle badge rim */}
          <circle cx="50" cy="50" r="48" fill="#6B302A" stroke="#EF5B4C" strokeWidth="2" />
          
          {/* Inner ring */}
          <circle cx="50" cy="50" r="40" fill="#EF5B4C" opacity="0.9" />
          <circle cx="50" cy="50" r="32" fill="#3A241F" />

          {/* 8-Petal Central Rosette Pattern */}
          <g transform="translate(50,50)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
              <g key={i} transform={`rotate(${angle})`}>
                <path
                  d="M0 0 C-8 -18 0 -30 0 -30 C0 -30 8 -18 0 0 Z"
                  fill="#F7F1E8"
                />
                <path
                  d="M0 -6 C-4 -15 0 -24 0 -24 C0 -24 4 -15 0 -6 Z"
                  fill="#EF5B4C"
                />
                <circle cx="0" cy="-35" r="3" fill="#D8BA91" />
              </g>
            ))}
            <circle cx="0" cy="0" r="8" fill="#D8BA91" />
            <circle cx="0" cy="0" r="4" fill="#6B302A" />
          </g>
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-tight">
          <span
            className={`font-arabic font-bold text-base md:text-lg tracking-wide ${textColors.arabic}`}
            dir="rtl"
          >
            المطعم اليمني
          </span>
          <span
            className={`font-serif uppercase tracking-widest text-xs md:text-sm font-semibold -mt-1 ${textColors.english}`}
          >
            Yemeni Restaurant
          </span>
        </div>
      )}
    </Link>
  );
};
