import { useEffect, useState } from 'react';
import { FiMenu, FiMessageSquare, FiPhoneCall, FiX } from 'react-icons/fi';
import { IoCarSportOutline } from 'react-icons/io5';
import { RiSteering2Line } from 'react-icons/ri';
import { BrandsSection } from './components/BrandsSection';
import { CarIllustration } from './components/CarIllustration';
import { Faq } from './components/Faq';
import { HeroVisuals } from './components/HeroVisuals';
import { Inventory } from './components/Inventory';
import { LatestUpdates } from './components/LatestUpdates';
import { FacebookLineIcon, InstagramLineIcon, ServiceIcon } from './components/ServiceIcons';
import { UiIcon, type UiIconName } from './components/UiIcons';
import {
  ABOUT_CLOSING,
  ABOUT_PARAGRAPHS,
  ADDRESS,
  BEYOND_ITEMS,
  FOUNDER_PARAGRAPHS,
  SERVICES,
} from './data';

const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;
const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`;
const WRAP = 'mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[72px]';
const SECTION_PAD = 'py-16 lg:py-[112px]';

const CONTACT_ITEMS: { label: string; value: string; href: string; icon: UiIconName }[] = [
  { label: 'Phone (India)', value: '+91 98190 00275', href: 'tel:+919819000275', icon: 'phone' },
  { label: 'Phone (UAE)', value: '+971 56773 8213', href: 'tel:+971567738213', icon: 'phone' },
  { label: 'Email', value: 'tilak@technocars.in', href: 'mailto:tilak@technocars.in', icon: 'mail' },
  { label: 'Website', value: 'www.technocars.in', href: 'https://www.technocars.in', icon: 'globe' },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  // Soft fade-in for sections as they scroll into view (hero is excluded; it animates on load).
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('main section:not([data-name="Hero"]), main footer'),
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -6% 0px' },
    );
    targets.forEach((el) => {
      el.classList.add('reveal');
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div id="top" className="surface-black-pure min-h-screen w-full overflow-x-clip">
      <main data-name="Techno Cars - Landing Page" className="mx-auto w-full">
        {/* ================= HEADER ================= */}
        <header
          data-name="Header"
          className="sticky top-0 z-40 w-full border-b border-[#262626] bg-black/90 backdrop-blur-md"
        >
          <div className={`py-2.5 lg:py-3 ${WRAP}`}>
            <div className="flex items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-4">
              <a
                href="#top"
                data-name="Header / Logo"
                onClick={() => setMenuOpen(false)}
                className="surface-black-pure block shrink-0 rounded-[10px] p-1.5 sm:rounded-[12px] sm:p-2 lg:justify-self-start lg:px-3.5 lg:py-2"
              >
                <img
                  src="/assets/techno-cars-logo.png"
                  alt="Techno Cars"
                  className="block h-[38px] w-[66px] object-contain sm:h-[44px] sm:w-[76px] lg:h-[50px] lg:w-[88px]"
                />
              </a>

              <nav
                data-name="Header / Menu"
                className="hidden items-center justify-center gap-12 lg:flex lg:justify-self-center"
              >
                <a href="#cars" className="text-style-nav-link">Cars</a>
                <a href="#services" className="text-style-nav-link">Services</a>
                <a href="#contact" className="text-style-nav-link">Contact</a>
              </nav>

              <div
                data-name="Header / Buttons"
                className="hidden shrink-0 items-center gap-3 lg:flex lg:justify-self-end"
              >
                <a
                  href="mailto:tilak@technocars.in?subject=Sell%20my%20car"
                  data-name="Header / Button - Sell Your Car"
                  className="btn-lift text-style-button-outline inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[50px] border border-[var(--color-gold-deep)] bg-[var(--color-dark-elevated)] px-6 text-[var(--color-gold-cream)]"
                >
                  <IoCarSportOutline aria-hidden="true" className="h-[18px] w-[18px] shrink-0" />
                  <span>Sell Your Car</span>
                </a>
                <a
                  href="tel:+919819000275"
                  data-name="Header / Button - Call Now"
                  className="btn-gold-filled text-style-button-filled inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap px-6"
                >
                  <FiPhoneCall aria-hidden="true" className="h-[17px] w-[17px] shrink-0" strokeWidth={2.2} />
                  <span>Call Now</span>
                </a>
              </div>

              <div className="flex items-center gap-2 lg:hidden">
                <a
                  href="tel:+919819000275"
                  data-name="Header / Mobile Call Now"
                  className="btn-gold-filled text-style-button-filled inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap px-3.5 !text-[12px]"
                >
                  <FiPhoneCall aria-hidden="true" className="h-[15px] w-[15px] shrink-0" strokeWidth={2.2} />
                  <span>Call Now</span>
                </a>
                <button
                  type="button"
                  aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((prev) => !prev)}
                  data-name="Header / Mobile Menu Button"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-[var(--color-gold-cream)] transition-opacity hover:opacity-80"
                >
                  {menuOpen ? (
                    <FiX aria-hidden="true" className="h-6 w-6" />
                  ) : (
                    <FiMenu aria-hidden="true" className="h-6 w-6" />
                  )}
                </button>
              </div>
            </div>

            {menuOpen && (
              <div
                data-name="Header / Mobile Drawer"
                className="absolute inset-x-0 top-full z-40 border-b border-[#262626] bg-black/95 px-4 pt-4 pb-5 backdrop-blur-md sm:px-8 lg:hidden"
              >
                <nav className="flex flex-col items-end gap-3 text-right">
                  <a
                    href="#cars"
                    onClick={() => setMenuOpen(false)}
                    className="text-style-nav-link py-1"
                  >
                    Cars
                  </a>
                  <a
                    href="#services"
                    onClick={() => setMenuOpen(false)}
                    className="text-style-nav-link py-1"
                  >
                    Services
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setMenuOpen(false)}
                    className="text-style-nav-link py-1"
                  >
                    Contact
                  </a>
                </nav>
                <div className="mt-4 flex flex-col items-end gap-2.5">
                  <a
                    href="mailto:tilak@technocars.in?subject=Sell%20my%20car"
                    onClick={() => setMenuOpen(false)}
                    className="btn-lift text-style-button-outline inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[50px] border border-[var(--color-gold-deep)] bg-[var(--color-dark-elevated)] px-5 !text-[12px] text-[var(--color-gold-cream)]"
                  >
                    <IoCarSportOutline aria-hidden="true" className="h-[17px] w-[17px] shrink-0" />
                    <span>Sell Your Car</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </header>

        {menuOpen && (
          <div
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-30 bg-black/65 backdrop-blur-md lg:hidden"
          />
        )}

        {/* ================= HERO ================= */}
        <div className="surface-black-carbon relative w-full">

          <section data-name="Hero" className={`relative pt-16 pb-16 sm:pt-20 lg:pt-24 lg:pb-[104px] ${WRAP}`}>
            <div className="hero-stage-glow pointer-events-none absolute inset-0" />
            <div className="relative z-10 mx-auto max-w-[920px] text-center">
              <h1 data-name="Hero / Headline" className="text-style-hero-headline anim-fade-rise">
                Your car journey, <span className="text-style-gold-accent">handled better.</span>
              </h1>
              <p data-name="Hero / Subtext" className="text-style-hero-subline anim-fade-rise-delay mx-auto mt-5 max-w-[720px] lg:mt-6">
                From finding the right car to financing, exchanging, insuring and maintaining it - Techno
                Cars brings every part of your automotive journey together.
              </p>
              <div
                data-name="Hero / Buttons"
                className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-row sm:items-center sm:justify-center lg:mt-10"
              >
                <a
                  href="#cars"
                  data-name="Hero / Button - View Cars"
                  className="btn-gold-filled text-style-button-filled inline-flex h-11 items-center justify-center gap-2 px-5 !text-[13px] sm:h-[52px] sm:gap-2.5 sm:px-7 sm:!text-[14px]"
                >
                  <RiSteering2Line aria-hidden="true" className="h-[19px] w-[19px] shrink-0 sm:h-5 sm:w-5" />
                  <span>View Cars</span>
                </a>
                <a
                  href="#contact"
                  data-name="Hero / Button - Contact Us"
                  className="btn-gold-outline text-style-button-outline inline-flex h-11 items-center justify-center gap-2 px-5 !text-[13px] sm:h-[52px] sm:gap-2.5 sm:px-7 sm:!text-[14px]"
                >
                  <FiMessageSquare aria-hidden="true" className="h-[18px] w-[18px] shrink-0 sm:h-[19px] sm:w-[19px]" strokeWidth={2} />
                  <span>Contact Us</span>
                </a>
              </div>
            </div>

            <HeroVisuals />
          </section>
        </div>

        {/* ================= TRUST STRIP ================= */}
        <section data-name="Trust Strip" className="surface-dark-services border-t border-[#262626]">
          <div className={`grid grid-cols-3 py-8 sm:py-10 lg:py-14 ${WRAP}`}>
            {[
              ['15+', 'Years in the market'],
              ['500+', 'Repeat customers'],
              ['360°', 'Vehicle checkpoints'],
            ].map(([num, label], i) => (
              <div
                key={num}
                data-name={`Trust Strip / Stat ${i + 1}`}
                className={`px-2 text-center sm:px-6 ${i > 0 ? 'border-l border-[#262626]' : ''}`}
              >
                <div className="text-style-stat-number !text-[28px] sm:!text-[46px] lg:!text-[60px]">
                  {num}
                </div>
                <div className="text-style-stat-caption mt-1 !text-[11px] !leading-[15px] sm:!text-[14px] sm:!leading-[22px]">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= INVENTORY ================= */}
        <Inventory />

        {/* ================= BRANDS ================= */}
        <BrandsSection />

        {/* ================= ABOUT ================= */}
        <section data-name="About" className={`surface-dark-cars border-t border-[#262626] ${SECTION_PAD}`}>
          <div className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${WRAP}`}>
            <div className="hover-glow group overflow-hidden rounded-[28px] border border-[#262626]">
              <img
                src="/assets/techno-cars-showroom.jpg"
                alt="Techno Cars showroom"
                className="h-[300px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-[420px] lg:h-[580px]"
              />
            </div>
            <div data-name="About / Text">
              <h2 className="text-style-section-heading">About Techno Cars</h2>
              <div className="mt-6 flex flex-col gap-5">
                {ABOUT_PARAGRAPHS.map((p) => (
                  <p key={p} className="text-style-body">{p}</p>
                ))}
                <p className="text-style-subheading">{ABOUT_CLOSING}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SERVICES ================= */}
        <section
          id="services"
          data-name="Services"
          className={`surface-dark-services border-t border-[#262626] ${SECTION_PAD}`}
        >
          <div className={WRAP}>
            <h2 className="text-style-section-heading text-center">Explore our services</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-6 lg:gap-6">
              {SERVICES.map((s, i) => {
                const isTop = s.align === 'top';
                return (
                  <article
                    key={s.title}
                    data-name={`Service Card ${i + 1}`}
                    className={`hover-lift hover-glow surface-card group relative flex min-h-[380px] flex-col overflow-hidden rounded-[28px] sm:min-h-[420px] ${
                      isTop ? 'justify-start' : 'justify-end'
                    } ${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} ${i === 4 ? 'md:col-span-2' : ''}`}
                  >
                    <img
                      src={s.image}
                      alt={s.title}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 ${
                        i < 3 ? 'h-[78%]' : 'h-[62%]'
                      } ${
                        isTop
                          ? 'top-0 bg-gradient-to-b from-[#171717] via-[#171717]/80 to-transparent'
                          : 'bottom-0 bg-gradient-to-t from-[#171717] via-[#171717]/80 to-transparent'
                      }`}
                    />
                    <div className="relative z-10 p-6 lg:p-8">
                      <h3 className="text-style-card-title !text-[20px] tracking-[0.04em]">{s.title}</h3>
                      <p className="text-style-body mt-2 !text-[15px] !leading-[24px]">{s.line}</p>
                      <ul className="mt-4 flex flex-col gap-2.5">
                        {s.points.map((pt) => (
                          <li key={pt} className="text-style-bullet flex gap-3">
                            <span className="gold-rule mt-[8px] h-[6px] w-[6px] shrink-0 rounded-full" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="mt-10 flex justify-center">
              <a
                href="#contact"
                data-name="Services / Button - Speak to Our Team"
                className="btn-gold-filled text-style-button-filled inline-flex h-[52px] items-center justify-center px-9"
              >
                Speak to Our Team
              </a>
            </div>
          </div>
        </section>

        {/* ================= BEYOND THE PURCHASE ================= */}
        <section data-name="Beyond the Purchase" className={`surface-black-carbon border-t border-[#262626] ${SECTION_PAD}`}>
          <div className={WRAP}>
            <div className="mx-auto max-w-[760px] text-center">
              <h2 className="text-style-section-heading">BEYOND THE PURCHASE</h2>
              <p className="text-style-subheading mt-4">Good ownership goes beyond the keys.</p>
              <p className="text-style-body mt-4">
                The relationship with your car continues long after the purchase. Techno Cars offers
                additional services designed to support different aspects of vehicle ownership.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
              {BEYOND_ITEMS.map((item, i) => (
                <div
                  key={item.title}
                  data-name={`Beyond / Item ${i + 1} - ${item.title}`}
                  className="hover-glow surface-tile rounded-[24px] p-6"
                >
                  <div className="inline-flex items-center justify-center">
                    <ServiceIcon name={item.icon} size={44} />
                  </div>
                  <h3 className="text-style-tile-label mt-5">{item.title}</h3>
                  <p className="text-style-bullet mt-2">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FOUNDER ================= */}
        <section data-name="Founder" className={`surface-dark-cars border-t border-[#262626] ${SECTION_PAD}`}>
          <div className={`grid items-center gap-10 lg:grid-cols-5 lg:gap-16 ${WRAP}`}>
            <div data-name="Founder / Text" className="lg:col-span-3">
              <h2 className="text-style-section-heading">THE FOUNDER</h2>
              <p className="text-style-subheading mt-4">
                A passion for automobiles. A commitment to people.
              </p>
              <div className="mt-6 flex flex-col gap-5">
                {FOUNDER_PARAGRAPHS.map((p) => (
                  <p key={p} className="text-style-body">{p}</p>
                ))}
              </div>
            </div>
            <div
              data-name="Founder / Photo Placeholder"
              role="img"
              aria-label="Photo placeholder for Tilak Lakhani"
              className="hero-visual-card flex h-[260px] w-full flex-col items-center justify-center gap-4 rounded-[28px] !border-dashed !border-[var(--color-gold-deep)] sm:h-[320px] lg:col-span-2 lg:h-[440px]"
            >
              <UiIcon name="user" size={56} />
              <span className="text-style-card-title !text-[20px]">Tilak Lakhani</span>
            </div>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section data-name="FAQ" className={`surface-dark-services border-t border-[#262626] ${SECTION_PAD}`}>
          <div className={WRAP}>
            <h2 className="text-style-section-heading text-center">FREQUENTLY ASKED QUESTIONS</h2>
            <Faq />
          </div>
        </section>

        {/* ================= LATEST CAR UPDATES ================= */}
        <LatestUpdates />

        {/* ================= CONTACT ================= */}
        <section id="contact" data-name="Contact" className={`surface-black-carbon border-t border-[#262626] ${SECTION_PAD}`}>
          <div className={WRAP}>
            <h2 className="text-style-section-heading text-center">Contact</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
              <div
                data-name="Contact / Address"
                className="hover-glow surface-card grid gap-6 rounded-[24px] p-6 sm:col-span-2 lg:col-span-4 lg:grid-cols-2 lg:gap-8"
              >
                <div className="flex flex-col justify-between gap-6">
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-4"
                >
                  <span className="surface-black-pure inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-[#2E2E2E]">
                    <UiIcon name="pin" />
                  </span>
                  <span className="min-w-0">
                    <span className="text-style-eyebrow block">ADDRESS</span>
                    <span className="text-style-footer-body mt-1 block break-words !text-white">{ADDRESS}</span>
                  </span>
                </a>
                <div data-name="Contact / Car Illustration" className="flex justify-center lg:justify-start">
                  <CarIllustration />
                </div>
                </div>
                <div
                  data-name="Contact / Google Map"
                  className="h-[220px] overflow-hidden rounded-[16px] border border-[#2E2E2E] lg:h-[240px]"
                >
                  <iframe
                    title="Techno Cars location on Google Maps"
                    src={MAPS_EMBED}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="map-dark h-full w-full border-0"
                  />
                </div>
              </div>
              {CONTACT_ITEMS.map((c) => {
                const isExternal = c.href.startsWith('http');
                return (
                  <a
                    key={c.label}
                    href={c.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    data-name={`Contact / ${c.label}`}
                    className="hover-glow surface-card flex items-start gap-4 rounded-[24px] p-6"
                  >
                    <span className="surface-black-pure inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-[#2E2E2E]">
                      <UiIcon name={c.icon} />
                    </span>
                    <span className="min-w-0">
                      <span className="text-style-eyebrow block">{c.label.toUpperCase()}</span>
                      <span className="text-style-footer-body mt-1 block break-words !text-white">{c.value}</span>
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= FOOTER ================= */}
        <footer data-name="Footer" className={`surface-black-carbon relative pt-16 pb-8 lg:pt-24 lg:pb-10 ${WRAP}`}>
          <div className="gold-divider-thin absolute top-0 left-0 h-[1px] w-full" />
          <div className="mx-auto flex max-w-[720px] flex-col items-center text-center">
            <div data-name="Footer / Logo" className="surface-black-pure inline-block rounded-[16px] p-6">
              <img src="/assets/techno-cars-logo.png" alt="Techno Cars" className="block h-auto w-[180px] sm:w-[216px]" />
            </div>
            <p data-name="Footer / Address" className="text-style-footer-body mt-5 inline-flex items-start justify-center gap-2 text-left sm:items-center sm:text-center">
              <span className="mt-[3px] sm:mt-0"><UiIcon name="pin" size={18} /></span>
              <span>{ADDRESS}</span>
            </p>
            <a
              href="tel:+919819000275"
              data-name="Footer / Button - Call Now"
              className="btn-gold-filled text-style-button-filled mt-7 inline-flex h-12 items-center justify-center px-9"
            >
              Call Now
            </a>
          </div>

          <div data-name="Footer / Wordmark" className="mt-12 overflow-hidden text-center lg:mt-16">
            <div className="text-style-footer-watermark">TECHNO CARS</div>
          </div>

          <div data-name="Footer / Gold Divider" className="gold-divider-thin mt-8 h-[1px] w-full lg:mt-10" />

          <div
            data-name="Footer / Bottom Bar"
            className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between"
          >
            <p className="text-style-footer-muted">© Techno Cars. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
              <span className="text-style-footer-muted inline-flex items-center gap-2">
                <InstagramLineIcon />
                <span>Techno Cars Mumbai</span>
              </span>
              <span className="text-style-footer-muted inline-flex items-center gap-2">
                <FacebookLineIcon />
                <span>Techno Cars</span>
              </span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
