import type { ReactElement } from 'react';
import {
  PiEnvelopeSimpleDuotone,
  PiMapPinDuotone,
  PiPhoneCallDuotone,
} from 'react-icons/pi';

export type UiIconName =
  | 'pin' | 'phone' | 'mail' | 'globe' | 'chevron-left' | 'chevron-right'
  | 'close' | 'plus' | 'minus' | 'user' | 'car';

const PATHS: Record<UiIconName, ReactElement> = {
  pin: (
    <>
      <path d="M12 21s-7-5.7-7-11a7 7 0 1 1 14 0c0 5.3-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  phone: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M4 7l8 6 8-6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>
  ),
  'chevron-left': <path d="M15 5l-7 7 7 7" />,
  'chevron-right': <path d="M9 5l7 7-7 7" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
    </>
  ),
  car: (
    <>
      <path d="M4 14l2-5.5A2 2 0 0 1 7.9 7h8.2A2 2 0 0 1 18 8.5L20 14" />
      <rect x="3" y="14" width="18" height="4.5" rx="1.5" />
      <circle cx="7" cy="18.5" r="1.5" />
      <circle cx="17" cy="18.5" r="1.5" />
    </>
  ),
};

export function UiIcon({
  name,
  size = 20,
  stroke = '#DCB189',
}: {
  name: UiIconName;
  size?: number;
  stroke?: string;
}) {
  if (name === 'pin') {
    return (
      <PiMapPinDuotone
        size={size}
        aria-hidden="true"
        className="shrink-0 text-[#E8BC91] drop-shadow-[0_2px_6px_rgba(199,134,97,0.3)]"
      />
    );
  }
  if (name === 'phone') {
    return (
      <PiPhoneCallDuotone
        size={size}
        aria-hidden="true"
        className="shrink-0 text-[#E8BC91] drop-shadow-[0_2px_6px_rgba(199,134,97,0.3)]"
      />
    );
  }
  if (name === 'mail') {
    return (
      <PiEnvelopeSimpleDuotone
        size={size}
        aria-hidden="true"
        className="shrink-0 text-[#E8BC91] drop-shadow-[0_2px_6px_rgba(199,134,97,0.3)]"
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      {PATHS[name]}
    </svg>
  );
}
