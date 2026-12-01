import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'La Cami Nutri',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F4F6EE] via-[#E7EDDF] to-[#FFEDD4] p-6 text-center text-[#10362A] ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#10362A]/10 text-[#10362A]">
          <Utensils className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="font-display text-sm font-bold text-[#10362A]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
