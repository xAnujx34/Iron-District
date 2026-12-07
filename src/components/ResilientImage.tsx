import { memo, useState } from 'react';
import { Dumbbell } from 'lucide-react';

export interface ResponsiveImageAsset {
  baseName: string;
  widths: readonly number[];
  width: number;
  height: number;
}

interface ResilientImageProps {
  asset: ResponsiveImageAsset;
  alt: string;
  sizes: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

function buildSrcSet(baseName: string, widths: readonly number[], ext: 'avif' | 'webp'): string {
  return widths.map((w) => `/images/${baseName}-${w}.${ext} ${w}w`).join(', ');
}

export const ResilientImage = memo(function ResilientImage({
  asset,
  alt,
  sizes,
  className = '',
  fallbackTitle,
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !asset.baseName) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[#151515] industrial-grid-bg text-[#929292] p-4 text-center ${className}`}
      >
        <Dumbbell className="w-7 h-7 text-[#C7F542]" aria-hidden="true" />
        <span className="font-headline text-sm uppercase tracking-wider text-[#F5F5F5]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  const avifSrcSet = buildSrcSet(asset.baseName, asset.widths, 'avif');
  const webpSrcSet = buildSrcSet(asset.baseName, asset.widths, 'webp');
  const largestWidth = asset.widths[asset.widths.length - 1];
  const defaultSrc = `/images/${asset.baseName}-${largestWidth}.webp`;

  return (
    <picture className="block w-full h-full">
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={defaultSrc}
        srcSet={webpSrcSet}
        sizes={sizes}
        alt={alt}
        width={asset.width}
        height={asset.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => setHasError(true)}
        className={className}
      />
    </picture>
  );
});
