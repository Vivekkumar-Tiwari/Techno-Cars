// Decorative gold line-art of two cars on a road line (fills the left side of the address card).
export function CarIllustration() {
  return (
    <svg
      viewBox="0 0 480 124"
      role="img"
      aria-label="Illustration of cars"
      className="h-auto w-full max-w-[460px]"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id="car-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#A1633C" />
          <stop offset="0.55" stopColor="#DCB189" />
          <stop offset="1" stopColor="#FCE7CC" />
        </linearGradient>
        <linearGradient id="road-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#A1633C" stopOpacity="0" />
          <stop offset="0.2" stopColor="#A1633C" stopOpacity="0.8" />
          <stop offset="0.8" stopColor="#A1633C" stopOpacity="0.8" />
          <stop offset="1" stopColor="#A1633C" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* road */}
      <path d="M0 108H480" stroke="url(#road-fade)" strokeWidth="1.5" />
      <path d="M40 118H120M160 118H260M300 118H400" stroke="#474747" strokeWidth="1.5" strokeDasharray="2 8" />

      {/* rear car (sedan, softer) */}
      <g stroke="#C78661" strokeWidth="1.5" opacity="0.55">
        <path d="M282 90V76Q282 70 292 68L322 62L348 42Q354 38 364 38H420Q432 38 440 46L456 64L470 70Q478 72 478 80V90" />
        <path d="M282 90H306M342 90H410M446 90H478" />
        <path d="M354 46L338 62H392V42H364Q358 42 354 46ZM400 42V62H436L422 42Z" />
        <circle cx="324" cy="92" r="16" />
        <circle cx="324" cy="92" r="6" />
        <circle cx="428" cy="92" r="16" />
        <circle cx="428" cy="92" r="6" />
      </g>

      {/* front car (SUV, gold gradient) */}
      <g stroke="url(#car-gold)" strokeWidth="2">
        <path d="M14 92V72Q14 64 24 62L58 56L82 32Q86 28 94 28H172Q182 28 188 34L210 58L244 64Q256 66 256 76V92" />
        <path d="M14 92H52M92 92H180M220 92H256" />
        <path d="M90 36L82 56H138V36ZM146 36V56H198L180 36Z" />
        <path d="M30 70H44M236 72H250" />
        <circle cx="72" cy="94" r="19" />
        <circle cx="72" cy="94" r="8" />
        <circle cx="200" cy="94" r="19" />
        <circle cx="200" cy="94" r="8" />
      </g>
    </svg>
  );
}
