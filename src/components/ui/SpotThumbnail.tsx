import React, { useState } from 'react';
import { Anchor, Plane, ShoppingBag } from 'lucide-react';
import type { HeritageSpot, TransitHub } from '../../types';
import { MotorelaIcon, PlazaIcon, SpotIcon } from '../icons/CustomIcons';

interface SpotThumbnailProps {
  imageUrl?: string;
  alt: string;
  spot?: HeritageSpot;
  hub?: TransitHub;
  className?: string;
}

export const SpotThumbnail: React.FC<SpotThumbnailProps> = ({
  imageUrl,
  alt,
  spot,
  hub,
  className = 'h-28 w-full',
}) => {
  const [failed, setFailed] = useState(false);

  if (imageUrl && !failed) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`object-cover bg-slate-200 ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-amber-900 text-amber-300 ${className}`}
    >
      {spot ? (
        <SpotIcon iconKey={spot.iconKey} className="h-8 w-8 opacity-90" />
      ) : hub?.kind === 'seaport' ? (
        <Anchor className="h-8 w-8 opacity-90" />
      ) : hub?.kind === 'airport' ? (
        <Plane className="h-8 w-8 opacity-90" />
      ) : hub?.kind === 'mall' ? (
        <ShoppingBag className="h-8 w-8 opacity-90" />
      ) : hub?.id === 'hub-divisoria' ? (
        <PlazaIcon className="h-8 w-8 opacity-90" />
      ) : (
        <MotorelaIcon className="h-8 w-8 opacity-90" />
      )}
      <span className="mt-1 px-2 text-center text-[10px] font-bold uppercase tracking-wider text-amber-200/80">
        {spot?.category ?? hub?.area ?? 'Cagayan de Oro'}
      </span>
    </div>
  );
};
