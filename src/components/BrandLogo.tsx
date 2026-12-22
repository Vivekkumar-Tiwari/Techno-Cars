import type { ReactElement } from 'react';

interface BrandLogoProps {
  slug: string;
  name: string;
  loadMask?: boolean;
}

const MASK_BRAND_COLORS: Record<string, string> = {
  'maruti-suzuki': '#E31837',
  tata: '#3B82F6',
  mahindra: '#E31837',
  toyota: '#EB0A1E',
  hyundai: '#5CA4E6',
  kia: '#F5F5F5',
  skoda: '#4BA82E',
  honda: '#E40521',
  renault: '#FFCC00',
  nissan: '#E5E7EB',
  citroen: '#E1251B',
  jeep: '#8FA34E',
  tesla: '#E82127',
};

const CUSTOM_BRAND_SVGS: Record<string, ReactElement> = {
  bmw: (
    <svg viewBox="0 0 40 40" className="h-9 w-9 sm:h-11 sm:w-11" aria-hidden="true">
      <circle cx="20" cy="20" r="18.5" fill="#111111" stroke="#D1D5DB" strokeWidth="1.6" />
      <circle cx="20" cy="20" r="12" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="0.9" />
      <path d="M20 8 A12 12 0 0 1 32 20 L20 20 Z" fill="#FFFFFF" />
      <path d="M8 20 A12 12 0 0 1 20 8 L20 20 Z" fill="#0066B1" />
      <path d="M20 20 L32 20 A12 12 0 0 1 20 32 Z" fill="#0066B1" />
      <path d="M8 20 L20 20 L20 32 A12 12 0 0 1 8 20 Z" fill="#FFFFFF" />
      <circle cx="20" cy="20" r="12" fill="none" stroke="#111111" strokeWidth="0.8" />
    </svg>
  ),
  'mercedes-benz': (
    <svg viewBox="0 0 40 40" className="h-9 w-9 sm:h-11 sm:w-11" aria-hidden="true">
      <circle cx="20" cy="20" r="17" fill="none" stroke="#E2E6EA" strokeWidth="2" />
      <circle cx="20" cy="20" r="15" fill="none" stroke="#9CA3AF" strokeWidth="0.7" />
      <path
        d="M20 3.5 L22.2 18.2 L34.3 28.2 L20 22.2 L5.7 28.2 L17.8 18.2 Z"
        fill="#E5E7EB"
        stroke="#9CA3AF"
        strokeWidth="0.6"
        strokeLinejoin="round"
      />
    </svg>
  ),
  volkswagen: (
    <svg viewBox="0 0 40 40" className="h-9 w-9 sm:h-11 sm:w-11" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="#004C97" stroke="#E5E7EB" strokeWidth="1.8" />
      <path
        d="M11.5 9.5 L17 21 L20 14.5 L23 21 L28.5 9.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 14 L16.2 29.5 L20 21.5 L23.8 29.5 L30.5 14"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  audi: (
    <svg viewBox="0 0 64 24" className="h-7 w-14 sm:h-8 sm:w-16" aria-hidden="true">
      <circle cx="14" cy="12" r="8.2" fill="none" stroke="#E2E5E9" strokeWidth="2.1" />
      <circle cx="26" cy="12" r="8.2" fill="none" stroke="#E2E5E9" strokeWidth="2.1" />
      <circle cx="38" cy="12" r="8.2" fill="none" stroke="#E2E5E9" strokeWidth="2.1" />
      <circle cx="50" cy="12" r="8.2" fill="none" stroke="#E2E5E9" strokeWidth="2.1" />
    </svg>
  ),
  'land-rover': (
    <svg viewBox="0 0 56 32" className="h-8 w-12 sm:h-9 sm:w-14" aria-hidden="true">
      <ellipse cx="28" cy="16" rx="25" ry="13.5" fill="#005A2B" stroke="#D1D5DB" strokeWidth="1.8" />
      <text
        x="28"
        y="15"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="6.8"
        fontWeight="700"
        fontFamily="sans-serif"
        letterSpacing="0.8"
      >
        LAND
      </text>
      <text
        x="28"
        y="22.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="6.8"
        fontWeight="700"
        fontFamily="sans-serif"
        letterSpacing="0.8"
      >
        ROVER
      </text>
    </svg>
  ),
  mg: (
    <svg viewBox="0 0 40 40" className="h-9 w-9 sm:h-11 sm:w-11" aria-hidden="true">
      <polygon
        points="13,3 27,3 37,13 37,27 27,37 13,37 3,27 3,13"
        fill="#C8102E"
        stroke="#E5E7EB"
        strokeWidth="1.6"
      />
      <text
        x="20"
        y="24.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="13.5"
        fontWeight="800"
        fontFamily="serif"
        letterSpacing="0.5"
      >
        MG
      </text>
    </svg>
  ),
  ferrari: (
    <svg viewBox="0 0 36 44" className="h-9 w-8 sm:h-11 sm:w-9" aria-hidden="true">
      <path d="M5 4 H31 V26 C31 35 18 41 18 41 C18 41 5 35 5 26 Z" fill="#FFF200" stroke="#111111" strokeWidth="1.4" />
      <rect x="6" y="5" width="8" height="3.2" fill="#009246" />
      <rect x="14" y="5" width="8" height="3.2" fill="#FFFFFF" />
      <rect x="22" y="5" width="8" height="3.2" fill="#CE2B37" />
      <path
        d="M21.5 14 c-1.4 0.3 -2.6 1.5 -3.1 3.1 c-0.8 -0.6 -2 -0.6 -2.9 0.2 c-1 0.9 -1.2 2.4 -0.4 3.5 c-1.6 1.2 -2.6 3 -2.6 5 c0 1.4 0.5 2.7 1.3 3.7 l1.8 -1.2 c-0.5 -0.7 -0.8 -1.5 -0.8 -2.3 c0 -1.3 0.7 -2.5 1.8 -3.1 l0.8 5.2 l2.1 0.4 l0.5 -4.4 l1.7 3.8 l1.9 -0.8 l-1.5 -4.7 c1.2 -1 2.2 -2.5 2.3 -4.2 c0.2 -2.1 -0.9 -3.9 -2.3 -4.2 Z"
        fill="#111111"
      />
      <text x="18" y="36.5" textAnchor="middle" fill="#111111" fontSize="5" fontWeight="800" fontFamily="sans-serif">
        SF
      </text>
    </svg>
  ),
  porsche: (
    <svg viewBox="0 0 36 44" className="h-9 w-8 sm:h-11 sm:w-9" aria-hidden="true">
      <path d="M5 4 H31 V26 C31 35 18 41 18 41 C18 41 5 35 5 26 Z" fill="#D5A021" stroke="#111111" strokeWidth="1.4" />
      <rect x="7" y="10" width="11" height="10" fill="#111111" />
      <line x1="7" y1="13" x2="18" y2="13" stroke="#D5A021" strokeWidth="1.2" />
      <line x1="7" y1="17" x2="18" y2="17" stroke="#D5A021" strokeWidth="1.2" />
      <rect x="18" y="10" width="11" height="10" fill="#C8102E" />
      <rect x="7" y="20" width="11" height="11" fill="#C8102E" />
      <rect x="18" y="20" width="11" height="11" fill="#111111" />
      <path d="M14 16 H22 V25 C22 28 18 30 18 30 C18 30 14 28 14 25 Z" fill="#FBBF24" stroke="#111111" strokeWidth="1" />
    </svg>
  ),
  lamborghini: (
    <svg viewBox="0 0 36 42" className="h-9 w-8 sm:h-11 sm:w-9" aria-hidden="true">
      <path d="M5 4 H31 V24 C31 33 18 39 18 39 C18 39 5 33 5 24 Z" fill="#111111" stroke="#DDB321" strokeWidth="2" />
      <path
        d="M12 27 l2.4 -4.5 l-2.2 -3.2 l3 -1.2 l1.8 -3 l3.5 0.5 l2.5 2.4 l-1.5 2.2 l2.8 4.4 l-2.4 1.6 l-2.2 -2.8 l-2.8 1.1 l-1.6 3.5 Z"
        fill="#DDB321"
      />
    </svg>
  ),
  mini: (
    <svg viewBox="0 0 56 26" className="h-7 w-14 sm:h-8 sm:w-16" aria-hidden="true">
      <path d="M3 9 H20 L18 12 H5 Z M5 13 H19 L17 16 H7 Z M8 17 H18 L17 19 H10 Z" fill="#E5E7EB" />
      <path d="M53 9 H36 L38 12 H51 Z M51 13 H37 L39 16 H49 Z M48 17 H38 L39 19 H46 Z" fill="#E5E7EB" />
      <circle cx="28" cy="13" r="8.5" fill="#111111" stroke="#E5E7EB" strokeWidth="1.8" />
      <text x="28" y="15.3" textAnchor="middle" fill="#FFFFFF" fontSize="5.8" fontWeight="800" fontFamily="sans-serif">
        MINI
      </text>
    </svg>
  ),
  volvo: (
    <svg viewBox="0 0 40 40" className="h-9 w-9 sm:h-11 sm:w-11" aria-hidden="true">
      <circle cx="19" cy="21" r="13.5" fill="none" stroke="#E5E7EB" strokeWidth="2.4" />
      <path d="M28.5 11.5 L34.5 5.5 M29 5.5 H34.5 V11" fill="none" stroke="#E5E7EB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="4" y="16.8" width="30" height="8.4" rx="1.2" fill="#003057" stroke="#E5E7EB" strokeWidth="1" />
      <text x="19" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="6.4" fontWeight="700" fontFamily="serif" letterSpacing="0.8">
        VOLVO
      </text>
    </svg>
  ),
  maserati: (
    <svg viewBox="0 0 36 42" className="h-9 w-8 sm:h-11 sm:w-9" aria-hidden="true">
      <ellipse cx="18" cy="21" rx="13" ry="17" fill="#0C2340" stroke="#E5E7EB" strokeWidth="1.6" />
      <path
        d="M18 8 V31 M12 12 V20 C12 22.5 15 24 18 24 C21 24 24 22.5 24 20 V12 M18 8 L16.2 12 H19.8 Z M12 10 L10.6 13 H13.4 Z M24 10 L22.6 13 H25.4 Z M15 28 H21"
        fill="none"
        stroke="#E5E7EB"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="14" y="29.5" width="8" height="2" fill="#C4161C" />
    </svg>
  ),
  bentley: (
    <svg viewBox="0 0 56 26" className="h-7 w-14 sm:h-8 sm:w-16" aria-hidden="true">
      <path d="M2 8 H21 L18 12 H5 Z M5 13 H20 L18 17 H8 Z M9 18 H19 L18 20 H12 Z" fill="#E5E7EB" />
      <path d="M54 8 H35 L38 12 H51 Z M51 13 H36 L38 17 H48 Z M47 18 H37 L38 20 H44 Z" fill="#E5E7EB" />
      <circle cx="28" cy="13" r="8.5" fill="#0B5D3B" stroke="#E5E7EB" strokeWidth="1.8" />
      <text x="28" y="16.5" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="serif">
        B
      </text>
    </svg>
  ),
  'rolls-royce': (
    <svg viewBox="0 0 32 40" className="h-9 w-8 sm:h-11 sm:w-9" aria-hidden="true">
      <rect x="4" y="3" width="24" height="34" rx="3" fill="#1F2937" stroke="#E5E7EB" strokeWidth="1.8" />
      <line x1="4" y1="9" x2="28" y2="9" stroke="#E5E7EB" strokeWidth="1.2" />
      <line x1="4" y1="31" x2="28" y2="31" stroke="#E5E7EB" strokeWidth="1.2" />
      <text x="16" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="serif" letterSpacing="-1">
        RR
      </text>
    </svg>
  ),
  jaguar: (
    <svg viewBox="0 0 56 28" className="h-8 w-14 sm:h-9 sm:w-16" aria-hidden="true">
      <path
        d="M8 18 C14 14 21 12 29 12 C35 12 41 10 46 8 C48 7.5 50 8.5 48.5 10 C45 12.5 40 14 35 15 C37 17.5 40 19.5 42 21.5 L39 22 C36 20 33 17.5 31 15.5 C25 16 19 17.5 13 21 L11 19.5 C15 17 17 16 18 15.2 C14 15.8 10.5 17 8 18 Z"
        fill="#E5E7EB"
      />
      <rect x="14" y="23.5" width="28" height="2" rx="1" fill="#A6192E" />
    </svg>
  ),
  'aston-martin': (
    <svg viewBox="0 0 56 24" className="h-7 w-14 sm:h-8 sm:w-16" aria-hidden="true">
      <path d="M2 7 H54 L47 16 H9 Z" fill="none" stroke="#E5E7EB" strokeWidth="1.6" strokeLinejoin="round" />
      <line x1="6" y1="10.5" x2="50" y2="10.5" stroke="#9CA3AF" strokeWidth="0.9" />
      <line x1="9" y1="13.5" x2="47" y2="13.5" stroke="#9CA3AF" strokeWidth="0.9" />
      <rect x="18" y="8" width="20" height="7" fill="#006341" />
      <text x="28" y="13" textAnchor="middle" fill="#FFFFFF" fontSize="4.6" fontWeight="700" fontFamily="sans-serif" letterSpacing="0.5">
        ASTON
      </text>
    </svg>
  ),
  mclaren: (
    <svg viewBox="0 0 56 24" className="h-7 w-14 sm:h-8 sm:w-16" aria-hidden="true">
      <path
        d="M8 17 C19 9 34 6 48 9 C42 12 35 15 26 17 C33 13 38 11 41 10 C31 9.5 19 13 8 17 Z"
        fill="#FF8000"
      />
    </svg>
  ),
  lexus: (
    <svg viewBox="0 0 48 32" className="h-8 w-12 sm:h-9 sm:w-14" aria-hidden="true">
      <ellipse cx="24" cy="16" rx="20" ry="13" fill="none" stroke="#E5E7EB" strokeWidth="2.2" />
      <path d="M21 7 L15 21 H33" fill="none" stroke="#E5E7EB" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  byd: (
    <svg viewBox="0 0 56 28" className="h-7 w-14 sm:h-8 sm:w-16" aria-hidden="true">
      <ellipse cx="28" cy="14" rx="24" ry="11" fill="none" stroke="#E60012" strokeWidth="2" />
      <text x="28" y="18" textAnchor="middle" fill="#E60012" fontSize="11.5" fontWeight="800" fontFamily="sans-serif" letterSpacing="1.5">
        BYD
      </text>
    </svg>
  ),
  vinfast: (
    <svg viewBox="0 0 40 36" className="h-8 w-9 sm:h-10 sm:w-11" aria-hidden="true">
      <path d="M6 7 L20 29 L34 7 H27.5 L20 19.5 L12.5 7 Z" fill="#2D74DA" />
      <path d="M12.5 7 L20 19.5 L27.5 7 H23 L20 12.5 L17 7 Z" fill="#93C5FD" />
    </svg>
  ),
  jsw: (
    <svg viewBox="0 0 52 28" className="h-7 w-13 sm:h-8 sm:w-15" aria-hidden="true">
      <rect x="4" y="4" width="44" height="20" rx="5" fill="#00529B" />
      <text x="26" y="18" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif" letterSpacing="1">
        JSW
      </text>
      <rect x="4" y="21" width="44" height="3" rx="1" fill="#E31E24" />
    </svg>
  ),
  'force-motors': (
    <svg viewBox="0 0 40 36" className="h-8 w-9 sm:h-10 sm:w-11" aria-hidden="true">
      <polygon points="8,6 34,6 28,13 14,13 12,17 25,17 21,23 10,23 7,30 2,30" fill="#2563EB" />
    </svg>
  ),
  denza: (
    <svg viewBox="0 0 40 36" className="h-8 w-9 sm:h-10 sm:w-11" aria-hidden="true">
      <circle cx="20" cy="18" r="14" fill="none" stroke="#38BDF8" strokeWidth="2.2" />
      <path d="M12 18 C16 11 24 11 28 18 C24 25 16 25 12 18 Z" fill="#0284C7" stroke="#E0F2FE" strokeWidth="1.2" />
    </svg>
  ),
};

export function BrandLogo({ slug, name, loadMask = true }: BrandLogoProps) {
  const customSvg = CUSTOM_BRAND_SVGS[slug];
  if (customSvg) {
    return (
      <div className="flex h-10 items-center justify-center sm:h-11" aria-label={`${name} logo`}>
        {customSvg}
      </div>
    );
  }

  const maskColor = MASK_BRAND_COLORS[slug];
  if (maskColor) {
    if (!loadMask) {
      return <div role="img" aria-label={`${name} logo`} className="h-9 w-16 sm:h-11 sm:w-20" />;
    }
    return (
      <div
        role="img"
        aria-label={`${name} logo`}
        className="h-9 w-16 bg-no-repeat sm:h-11 sm:w-20"
        style={{
          backgroundColor: maskColor,
          WebkitMaskImage: `url(/brands/${slug}.svg)`,
          maskImage: `url(/brands/${slug}.svg)`,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
        }}
      />
    );
  }

  return <span className="text-sm font-semibold tracking-wide text-neutral-200">{name}</span>;
}
