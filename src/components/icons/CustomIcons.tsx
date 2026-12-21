import React from 'react';
import type { HeritageSpot } from '../../types';

interface IconProps {
  className?: string;
}

/** Iconic 1964 CDO Motorela: 4-wheel covered motorcycle cab */
export const MotorelaIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M4 9.5C4 7.5 5.5 6 7.5 6H17.5C19.2 6 20.5 7.3 20.5 9V15.5C20.5 16.3 19.8 17 19 17H5C4.2 17 3.5 16.3 3.5 15.5V9.5H4Z" />
    <path d="M3.5 12.5H20.5" />
    <path d="M9.5 6V12.5" />
    <path d="M14.5 6V12.5" />
    <circle cx="7" cy="18.5" r="2" />
    <circle cx="17" cy="18.5" r="2" />
  </svg>
);

/** Classic Filipino Jeepney / Multicab front silhouette */
export const JeepneyIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 10L6.5 5.5C6.8 4.6 7.6 4 8.5 4H15.5C16.4 4 17.2 4.6 17.5 5.5L19 10" />
    <rect x="4" y="10" width="16" height="7.5" rx="2" />
    <path d="M7.5 7H16.5" />
    <circle cx="7.5" cy="13.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="16.5" cy="13.5" r="1" fill="currentColor" stroke="none" />
    <path d="M10.5 13.5H13.5" />
    <path d="M6.5 17.5V19.5" />
    <path d="M17.5 17.5V19.5" />
  </svg>
);

/** 1922 CDO Old Water Tower (City Museum) */
export const WaterTowerIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M6 7L12 3L18 7" />
    <rect x="7" y="7" width="10" height="5" rx="1" />
    <path d="M8 12L7 20" />
    <path d="M16 12L17 20" />
    <path d="M12 12V20" />
    <path d="M6 20H18" />
    <path d="M7.5 16H16.5" />
  </svg>
);

/** St. Augustine Metropolitan Cathedral facade */
export const CathedralIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 3V7" />
    <path d="M10 5H14" />
    <path d="M5 20V11L8 8V20" />
    <path d="M16 20V8L19 11V20" />
    <path d="M8 12L12 8L16 12" />
    <path d="M10 20V16C10 14.9 10.9 14 12 14C13.1 14 14 14.9 14 16V20" />
    <path d="M3.5 20H20.5" />
  </svg>
);

/** Gaston Park trees & fountain commons */
export const ParkIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 15V20" />
    <path d="M8 20H16" />
    <circle cx="12" cy="9" r="5" />
    <path d="M5.5 14C4.1 14 3 12.9 3 11.5C3 10.3 3.9 9.2 5.1 9" />
    <path d="M18.5 14C19.9 14 21 12.9 21 11.5C21 10.3 20.1 9.2 18.9 9" />
    <path d="M6 14V20" />
    <path d="M18 14V20" />
  </svg>
);

/** Plaza Divisoria civic monument */
export const PlazaIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M10 17L11 6L12 4L13 6L14 17" />
    <rect x="7" y="17" width="10" height="3" rx="0.5" />
    <path d="M4 20H20" />
  </svg>
);

/** Macahambus Cave & Gorge arch */
export const CaveIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M3 19L7 8L12 5L17 8L21 19H3Z" />
    <path d="M9 19V14.5C9 12.8 10.3 11.5 12 11.5C13.7 11.5 15 12.8 15 14.5V19" />
  </svg>
);

/** Cultural museum columns & Mindanawan motif */
export const CultureIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M3 9L12 4L21 9H3Z" />
    <path d="M6 9V18" />
    <path d="M10 9V18" />
    <path d="M14 9V18" />
    <path d="M18 9V18" />
    <path d="M4 18H20" />
    <path d="M3 20.5H21" />
  </svg>
);

export const SpotIcon: React.FC<{
  iconKey: HeritageSpot['iconKey'];
  className?: string;
}> = ({ iconKey, className }) => {
  switch (iconKey) {
    case 'museum':
      return <WaterTowerIcon className={className} />;
    case 'cathedral':
      return <CathedralIcon className={className} />;
    case 'park':
      return <ParkIcon className={className} />;
    case 'plaza':
      return <PlazaIcon className={className} />;
    case 'cave':
      return <CaveIcon className={className} />;
    case 'culture':
    default:
      return <CultureIcon className={className} />;
  }
};
