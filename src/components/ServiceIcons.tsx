import React from 'react';

export type ServiceIconName =
  | 'trading'
  | 'bank-dsa'
  | 'car-loans'
  | 'exchange'
  | 'new-cars'
  | 'insurance'
  | 'ppf'
  | 'existing-loan'
  | 'warranty'
  | 'service-advice';

interface ServiceIconProps {
  name: ServiceIconName;
  size?: number;
}

export function ServiceIcon({ name, size = 32 }: ServiceIconProps): React.ReactElement {
  const commonProps = {
    width: size,
    height: size,
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: '#DCB189',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (name) {
    case 'trading':
      return (
        <svg {...commonProps}>
          <path d="M5 18l2.5-6.5A2 2 0 0 1 9.37 10h13.26a2 2 0 0 1 1.87 1.5L27 18" />
          <rect x="3" y="18" width="26" height="6" rx="1.5" />
          <circle cx="8.5" cy="24" r="2.5" fill="#1B1B1B" />
          <circle cx="23.5" cy="24" r="2.5" fill="#1B1B1B" />
          <path d="M11 6h10M18 3.5L21 6l-3 2.5" />
        </svg>
      );
    case 'bank-dsa':
      return (
        <svg {...commonProps}>
          <path d="M4 12L16 5l12 7H4z" />
          <path d="M7 12v11M13 12v11M19 12v11M25 12v11" />
          <path d="M4 23h24M3 26.5h26" />
        </svg>
      );
    case 'car-loans':
      return (
        <svg {...commonProps}>
          <rect x="4" y="7" width="24" height="18" rx="2" />
          <path d="M4 12.5h24" />
          <path d="M13 16.5h5M13 19.5h4M15.5 16.5c1.5 0 2.5.7 2.5 1.7s-1 1.7-2.5 1.7L18 23" />
        </svg>
      );
    case 'exchange':
      return (
        <svg {...commonProps}>
          <path d="M6 11h19l-3.5-3.5M25 11l-3.5 3.5" />
          <path d="M26 21H7l3.5-3.5M7 21l3.5 3.5" />
        </svg>
      );
    case 'new-cars':
      return (
        <svg {...commonProps}>
          <path d="M16 4l2.2 5.3L23.5 11.5l-5.3 2.2L16 19l-2.2-5.3-5.3-2.2 5.3-2.2L16 4z" />
          <path d="M6 25h20M8.5 21.5l2-3.5h11l2 3.5" />
        </svg>
      );
    case 'insurance':
      return (
        <svg {...commonProps}>
          <path d="M16 4l10 4v7.5c0 6.2-4.2 10.6-10 12.5-5.8-1.9-10-6.3-10-12.5V8l10-4z" />
          <path d="M11.5 16l3 3 6-6.5" />
        </svg>
      );
    case 'ppf':
      return (
        <svg {...commonProps}>
          <path d="M16 4l11 6-11 6-11-6 11-6z" />
          <path d="M5 16l11 6 11-6" />
          <path d="M5 22l11 6 11-6" />
        </svg>
      );
    case 'existing-loan':
      return (
        <svg {...commonProps}>
          <circle cx="11" cy="16" r="5" />
          <circle cx="11" cy="16" r="1.5" />
          <path d="M16 16h11v4M23 16v3.5" />
        </svg>
      );
    case 'warranty':
      return (
        <svg {...commonProps}>
          <circle cx="16" cy="13.5" r="7.5" />
          <path d="M13.2 13.5l2 2 4-4" />
          <path d="M12 20l-2 8 6-3 6 3-2-8" />
        </svg>
      );
    case 'service-advice':
      return (
        <svg {...commonProps}>
          <path d="M21.5 6.5a5.5 5.5 0 0 0-6.9 6.9L6.5 21.5a2.1 2.1 0 0 0 3 3l8.1-8.1a5.5 5.5 0 0 0 6.9-6.9l-3.2 3.2-2.5-2.5 2.7-3.7z" />
        </svg>
      );
  }
}

export function InstagramLineIcon(): React.ReactElement {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#DCB189"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="#DCB189" />
    </svg>
  );
}

export function FacebookLineIcon(): React.ReactElement {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#DCB189"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17 3h-3a5 5 0 0 0-5 5v3H6v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1h3V3z" />
    </svg>
  );
}
