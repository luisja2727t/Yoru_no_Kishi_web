import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
  layout?: 'horizontal' | 'emblem';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  compact = false,
  layout = 'horizontal',
}) => {
  if (layout === 'emblem') {
    const emblemSrc =
      variant === 'light'
        ? '/images/brand/full-logo-light.png'
        : '/images/brand/full-logo-dark.png';

    return (
      <span className="inline-flex items-center select-none">
        <img
          src={emblemSrc}
          alt="Yoru no Kishill"
          className="h-24 sm:h-28 w-auto object-contain transition-opacity duration-200 hover:opacity-90"
        />
      </span>
    );
  }

  const wordmarkSrc =
    variant === 'light'
      ? '/images/brand/wordmark-light.png'
      : '/images/brand/wordmark-dark.png';

  return (
    <span className="inline-flex items-center select-none">
      <img
        src={wordmarkSrc}
        alt="Yoru no Kishill"
        className={`w-auto object-contain transition-opacity duration-200 hover:opacity-85 ${
          compact ? 'h-6 sm:h-7' : 'h-7 sm:h-8'
        }`}
      />
    </span>
  );
};
