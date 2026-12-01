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
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F7F1E7] via-[#EFE5D5] to-[#E88D67]/25 p-6 text-center text-[#2F2A26] ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#5A7D5A]/15 text-[#436143]">
          <Utensils className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="font-display text-sm font-bold text-[#2F2A26]">{fallbackTitle}</p>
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
