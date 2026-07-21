'use client';

import React from 'react';

interface YemeniOrnamentProps {
  variant?: 'divider' | 'watermark' | 'icon' | 'corner';
  className?: string;
  size?: number;
}

export const YemeniOrnament: React.FC<YemeniOrnamentProps> = ({
  variant = 'divider',
  className = '',
  size = 24
}) => {
  if (variant === 'watermark') {
    return (
      <div className={`pointer-events-none select-none opacity-[0.04] dark:opacity-[0.06] ${className}`}>
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="currentColor">
          <path d="M50 0 L62 38 L100 50 L62 62 L50 100 L38 62 L0 50 L38 38 Z" />
          <circle cx="50" cy="50" r="16" />
        </svg>
      </div>
    );
  }

  if (variant === 'divider') {
    return (
      <div className={`flex items-center justify-center gap-3 my-6 text-sand ${className}`}>
        <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-sand/60" />
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-terracotta flex-shrink-0"
        >
          <path
            d="M16 2L19.5 12.5L30 16L19.5 19.5L16 30L12.5 19.5L2 16L12.5 12.5L16 2Z"
            fill="currentColor"
            opacity="0.8"
          />
          <circle cx="16" cy="16" r="4" fill="#6B302A" />
        </svg>
        <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-sand/60" />
      </div>
    );
  }

  if (variant === 'icon') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`inline-block ${className}`}
      >
        <path
          d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
          fill="currentColor"
        />
        <circle cx="12" cy="12" r="3" fill="#FFFFFF" opacity="0.9" />
      </svg>
    );
  }

  return (
    <div className={`text-sand/40 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <path d="M0 0 H40 V40" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="20" cy="20" r="6" fill="currentColor" />
      </svg>
    </div>
  );
};
