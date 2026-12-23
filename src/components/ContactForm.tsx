import { useState } from 'react';
import { FiCheckCircle, FiExternalLink, FiStar } from 'react-icons/fi';
import {
  PiClockDuotone,
  PiEnvelopeSimpleDuotone,
  PiMapPinDuotone,
  PiPhoneCallDuotone,
} from 'react-icons/pi';
import { ADDRESS, GOOGLE_PROFILE_URL, OPENING_HOURS, PHONE_PRIMARY } from '../data';

const INQUIRY_TOPICS = [
  'Buy a Car',
  'Sell / Consign Car',
  'Saraswat Bank Loan',
  'Test Drive',
  'PPF / Service',
  'Other',
];

function GoogleGIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export function ContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setTopic(INQUIRY_TOPICS[0]);
    setMessage('');
    setSubmitted(false);
  };

  return (
    <div
      data-name="Contact / Form Card"
      className="hover-glow surface-card relative overflow-hidden rounded-[14px] sm:col-span-3"
    >
      <div className="gold-divider-thin h-[2px] w-full opacity-80" />

      <div className="grid gap-6 p-4 sm:gap-8 sm:p-7 lg:grid-cols-12 lg:gap-12 lg:p-10">
        {/* Left Showroom & Google Review Panel */}
        <div className="flex flex-col justify-between gap-7 lg:col-span-5">
          <div>
            <h3 className="text-style-card-title !text-[26px] sm:!text-[32px]">
              Connect With <span className="text-style-gold-accent">Tilak Lakhani</span>
            </h3>
            <p className="text-style-body mt-3 !text-[15px] !leading-[26px]">
              Looking for a specific luxury car, evaluating a trade-in, or checking Saraswat Bank loan options? Write
              directly to Tilak Sir for personalised showroom assistance.
            </p>

            {/* Clean Google Review Button with official Google G icon - stays single line on mobile */}
            <div className="mt-5 flex items-center sm:mt-6">
              <a
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-lift inline-flex items-center gap-2 whitespace-nowrap !rounded-[4px] border border-[var(--color-gold-deep)] bg-[#111111] px-3.5 py-2 text-[11.5px] font-medium text-white sm:gap-2.5 sm:px-5 sm:py-2.5 sm:text-[13px]"
              >
                <GoogleGIcon />
                <span className="flex items-center gap-0.5 text-[#FBBC05]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <FiStar key={idx} className="h-3 w-3 fill-[#FBBC05] sm:h-3.5 sm:w-3.5" />
                  ))}
                </span>
                <span className="text-[var(--color-gold-cream)]">5.0 Google Reviews</span>
                <FiExternalLink className="h-3 w-3 shrink-0 text-[var(--color-gold-soft)] sm:h-3.5 sm:w-3.5" />
              </a>
            </div>
          </div>

          <div className="surface-tile space-y-3 rounded-[10px] p-4 text-[13px] text-[var(--color-grey-light)] sm:space-y-3.5 sm:p-5 sm:text-[13.5px]">
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 transition-colors hover:text-white"
            >
              <PiMapPinDuotone className="mt-0.5 h-4 w-4 shrink-0 text-[#E8BC91] drop-shadow-[0_2px_6px_rgba(199,134,97,0.3)]" />
              <span>{ADDRESS}</span>
            </a>
            <div className="flex items-center gap-3">
              <PiClockDuotone className="h-4 w-4 shrink-0 text-[#E8BC91] drop-shadow-[0_2px_6px_rgba(199,134,97,0.3)]" />
              <span>{OPENING_HOURS}</span>
            </div>
            <a
              href={`tel:${PHONE_PRIMARY.replace(/\s+/g, '')}`}
              className="flex items-center gap-3 transition-colors hover:text-white"
            >
              <PiPhoneCallDuotone className="h-4 w-4 shrink-0 text-[#E8BC91] drop-shadow-[0_2px_6px_rgba(199,134,97,0.3)]" />
              <span>{PHONE_PRIMARY}</span>
            </a>
            <a
              href="mailto:tilak@technocars.in"
              className="flex items-center gap-3 transition-colors hover:text-white"
            >
              <PiEnvelopeSimpleDuotone className="h-4 w-4 shrink-0 text-[#E8BC91] drop-shadow-[0_2px_6px_rgba(199,134,97,0.3)]" />
              <span>tilak@technocars.in</span>
            </a>
          </div>
        </div>

        {/* Right Luxury Inquiry Form */}
        <div className="rounded-[12px] border border-[#2A2A2A] bg-[#111111]/85 p-4 sm:p-6 lg:col-span-7">
          {submitted ? (
            <div className="flex h-full min-h-[340px] flex-col items-center justify-center p-4 text-center">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                <FiCheckCircle className="h-8 w-8" />
              </div>
              <h4 className="text-style-card-title mt-4 !text-[24px]">
                Thank you, {name || 'Valued Guest'}!
              </h4>
              <p className="text-style-body mt-2 max-w-[440px] !text-[14px] !leading-[22px]">
                Your message regarding <strong className="text-[var(--color-gold-cream)]">{topic}</strong> has been
                noted. Tilak Lakhani’s team will reach out shortly on{' '}
                <strong className="text-white">{phone || 'your phone'}</strong>.
              </p>
              <div className="mt-6 grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:justify-center sm:gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn-gold-outline text-style-button-outline inline-flex h-11 items-center justify-center whitespace-nowrap !rounded-[4px] px-3 !text-[11.5px] sm:px-6 sm:!text-[13px]"
                >
                  Send Another
                </button>
                <a
                  href={`tel:${PHONE_PRIMARY.replace(/\s+/g, '')}`}
                  className="btn-gold-filled text-style-button-filled inline-flex h-11 items-center justify-center whitespace-nowrap !rounded-[4px] px-3 !text-[11.5px] uppercase tracking-[0.06em] sm:px-6 sm:!text-[13px] sm:tracking-[0.08em]"
                >
                  Call Directly
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Interactive Topic Pills */}
              <div>
                <span className="mb-2 block text-[11px] font-semibold tracking-[0.14em] text-[var(--color-gold-mid)] uppercase">
                  How Can We Help?
                </span>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_TOPICS.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`!rounded-[4px] px-3.5 py-1.5 text-[12px] font-medium transition-all ${
                          active
                            ? 'btn-gold-filled text-black shadow-sm'
                            : 'border border-[#2E2E2E] bg-[#181818] text-[var(--color-grey-light)] hover:border-[var(--color-gold-deep)] hover:text-white'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-[11px] font-semibold tracking-[0.12em] text-[var(--color-grey-light)] uppercase"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-[12px] border border-[#2E2E2E] bg-[#171717] px-4 py-3 text-[14px] text-white placeholder:text-[var(--color-grey-mid)] transition-colors focus:border-[var(--color-gold-soft)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-[11px] font-semibold tracking-[0.12em] text-[var(--color-grey-light)] uppercase"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-[12px] border border-[#2E2E2E] bg-[#171717] px-4 py-3 text-[14px] text-white placeholder:text-[var(--color-grey-mid)] transition-colors focus:border-[var(--color-gold-soft)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-[11px] font-semibold tracking-[0.12em] text-[var(--color-grey-light)] uppercase"
                >
                  Email Address (Optional)
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-[12px] border border-[#2E2E2E] bg-[#171717] px-4 py-3 text-[14px] text-white placeholder:text-[var(--color-grey-mid)] transition-colors focus:border-[var(--color-gold-soft)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-[11px] font-semibold tracking-[0.12em] text-[var(--color-grey-light)] uppercase"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share the car you're interested in, preferred visit time, or details about your vehicle..."
                  className="w-full resize-none rounded-[12px] border border-[#2E2E2E] bg-[#171717] px-4 py-3 text-[14px] text-white placeholder:text-[var(--color-grey-mid)] transition-colors focus:border-[var(--color-gold-soft)] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <button
                  type="submit"
                  className="btn-gold-filled text-style-button-filled inline-flex h-11 items-center justify-center whitespace-nowrap !rounded-[4px] px-3 !text-[11.5px] uppercase tracking-[0.06em] sm:h-12 sm:px-8 sm:!text-[13px] sm:tracking-[0.08em]"
                >
                  Send Message
                </button>
                <a
                  href={`tel:${PHONE_PRIMARY.replace(/\s+/g, '')}`}
                  className="btn-gold-outline text-style-button-outline inline-flex h-11 items-center justify-center whitespace-nowrap !rounded-[4px] px-3 !text-[11.5px] uppercase tracking-[0.06em] sm:h-12 sm:px-6 sm:!text-[13px] sm:tracking-[0.08em]"
                >
                  Call Directly
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
