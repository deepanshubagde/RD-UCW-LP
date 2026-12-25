import { useState, type ImgHTMLAttributes } from 'react';
import { DharmaChakraIcon } from './DharmaOrnament';

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
  fallbackTone?: 'dark' | 'light';
}

export function SafeImage({
  fallbackLabel = 'Image',
  fallbackTone = 'dark',
  className = '',
  alt = '',
  ...props
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const bg =
      fallbackTone === 'dark'
        ? 'bg-gradient-to-br from-[#261E14] to-[#0B0907] text-[#EFBD59]/80'
        : 'bg-gradient-to-br from-[#F2E7D3] to-[#E8D9BE] text-[#9A6B13]';
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center ${bg} ${className}`}
        role="img"
        aria-label={alt || fallbackLabel}
      >
        <DharmaChakraIcon className="w-8 h-8 mb-2 opacity-75" />
        <span className="text-xs font-medium tracking-wide">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      {...props}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
