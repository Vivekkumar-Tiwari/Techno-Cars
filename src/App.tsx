import { useEffect, useState } from 'react';
import { FiArrowRight, FiMenu, FiX } from 'react-icons/fi';
import { BrandsSection } from './components/BrandsSection';
import { CarDetailModal } from './components/CarDetailModal';
import { ContactForm } from './components/ContactForm';
import { Faq } from './components/Faq';
import { HeroVisuals } from './components/HeroVisuals';
import { Inventory } from './components/Inventory';
import { LatestUpdates } from './components/LatestUpdates';
import { LazyImage } from './components/LazyImage';
import { ReviewsStrip } from './components/ReviewsStrip';
import { FinancingSection, SellAndConsignSection } from './components/SellAndFinancingSection';
import { FacebookLineIcon, InstagramLineIcon, ServiceIcon } from './components/ServiceIcons';
import { TrustShowcase } from './components/TrustShowcase';
import { UiIcon, type UiIconName } from './components/UiIcons';
import {
  ABOUT_CLOSING,
  ABOUT_PARAGRAPHS,
  ADDRESS,
  BEYOND_ITEMS,
  CARWALE_URL,
  FOUNDER_PARAGRAPHS,
  GOOGLE_PROFILE_URL,
  OPENING_HOURS,
  PHONE_PRIMARY,
  PHONE_SECONDARY,
  SERVICES,
  type Car,
} from './data';

const WRAP = 'mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[72px]';
const SECTION_PAD = 'py-10 sm:py-14 lg:py-[96px]';

const CONTACT_ITEMS: { label: string; value: string; href: string; icon: UiIconName }[] = [
  { label: 'Phone (Primary)', value: PHONE_PRIMARY, href: `tel:${PHONE_PRIMARY.replace(/\s+/g, '')}`, icon: 'phone' },
  { label: 'Phone (Showroom)', value: PHONE_SECONDARY, href: `tel:${PHONE_SECONDARY.replace(/\s+/g, '')}`, icon: 'phone' },
  { label: 'Email', value: 'tilak@technocars.in', href: 'mailto:tilak@technocars.in', icon: 'mail' },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  const handleSelectCar = (car: Car) => {
    setMenuOpen(false);
    setSelectedCar(car);
  };

  const handleCloseCarModal = () => {
    setSelectedCar(null);
  };

  const handleContactFromModal = () => {
    setSelectedCar(null);
    setTimeout(() => {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  // Close mobile menu on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  // Transparent header at top of hero; solid blurred background once user scrolls.
  useEffect(() => {
    const onScroll = () => setHeaderScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      if (!el.classList.contains('is-visible')) {
        el.classList.add('reveal');
        io.observe(el);
      }
    });
    return () => io.disconnect();
  }, []);

  return (
    <div id="top" className="surface-black-pure min-h-screen w-full overflow-x-clip">
      <main data-name="Techno Cars - Landing Page" className="mx-auto w-full">
        {/* ================= HEADER ================= */}
        <header
          data-name="Header"
          className={`fixed inset-x-0 top-0 z-40 w-full transition-all duration-300 ${
            headerScrolled || menuOpen
              ? 'border-b border-[#262626] bg-black/90 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.45)]'
              : 'border-b border-transparent bg-transparent'
          }`}
        >
          <div className={`py-2.5 lg:py-3 ${WRAP}`}>
            <div className="flex items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-4">
              <a
                href="#top"
                data-name="Header / Logo"
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="block shrink-0 lg:justify-self-start"
              >
                <img
                  src="/assets/techno-cars-logo.png"
                  alt="Techno Cars"
                  className="block h-[42px] w-[72px] object-contain sm:h-[48px] sm:w-[82px] lg:h-[54px] lg:w-[94px]"
                />
              </a>

              <nav
                data-name="Header / Menu"
                className="hidden items-center justify-center gap-10 lg:flex lg:justify-self-center"
              >
                <a href="#cars" className="text-style-nav-link">
                  Cars
                </a>
                <a href="#services" className="text-style-nav-link">
                  Services
                </a>
                <a href="#financing" className="text-style-nav-link">
                  Financing
                </a>
                <a href="#contact" className="text-style-nav-link">
                  Contact
                </a>
              </nav>

              <div
                data-name="Header / Buttons"
                className="hidden shrink-0 items-center gap-3 lg:flex lg:justify-self-end"
              >
                <a
                  href="#contact"
                  data-name="Header / Button - Contact Us"
                  className="btn-gold-filled text-style-button-filled inline-flex h-10 items-center justify-center whitespace-nowrap !rounded-[4px] px-6 uppercase tracking-[0.08em]"
                >
                  Contact Us
                </a>
              </div>

              <div className="flex items-center gap-2 lg:hidden">
                <a
                  href="#contact"
                  data-name="Header / Mobile Contact Us"
                  className="btn-gold-filled text-style-button-filled inline-flex h-9 items-center justify-center whitespace-nowrap !rounded-[4px] px-4 !text-[12px] uppercase tracking-[0.06em]"
                >
                  Contact Us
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
                  <a href="#cars" onClick={() => setMenuOpen(false)} className="text-style-nav-link py-1">
                    Cars
                  </a>
                  <a href="#services" onClick={() => setMenuOpen(false)} className="text-style-nav-link py-1">
                    Services
                  </a>
                  <a href="#financing" onClick={() => setMenuOpen(false)} className="text-style-nav-link py-1">
                    Financing
                  </a>
                  <a href="#contact" onClick={() => setMenuOpen(false)} className="text-style-nav-link py-1">
                    Contact
                  </a>
                </nav>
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

        {/* ================= HERO (Slate-inspired full-bleed linear slider) ================= */}
        <HeroVisuals />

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
            <Inventory onSelectCar={handleSelectCar} />

            {/* ================= BRANDS ================= */}
            <BrandsSection />

            {/* ================= SERVICES (Clean editorial cards directly under Brands) ================= */}
            <section
              id="services"
              data-name="Services"
              className={`surface-dark-services border-t border-[#262626] ${SECTION_PAD}`}
            >
              <div className={WRAP}>
                <div className="mx-auto max-w-[700px] text-center">
                  <span className="text-style-eyebrow uppercase">What We Offer</span>
                  <h2 className="text-style-section-heading mt-2">Explore our services</h2>
                  <p className="text-style-body mt-3 !text-[15px]">
                    Every part of buying, financing, protecting, and owning your car handled with care.
                  </p>
                </div>

                <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-6 lg:gap-6">
                  {SERVICES.map((s, i) => (
                    <article
                      key={s.title}
                      data-name={`Service Card ${i + 1}`}
                      className={`hover-glow surface-card group flex flex-col overflow-hidden rounded-[20px] ${
                        i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
                      } ${i === 4 ? 'md:col-span-2' : ''}`}
                    >
                      <div className="relative h-[200px] w-full shrink-0 overflow-hidden border-b border-[#262626] bg-[#0E0E0E] sm:h-[220px]">
                        <LazyImage
                          src={s.image}
                          alt={s.title}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <h3 className="text-style-card-title !text-[19px] tracking-[0.04em]">{s.title}</h3>
                          <p className="text-style-body mt-2 !text-[14.5px] !leading-[23px]">{s.line}</p>
                          <ul className="mt-4 flex flex-col gap-2">
                            {s.points.map((pt) => (
                              <li key={pt} className="text-style-bullet flex gap-2.5 !text-[13.5px]">
                                <span className="gold-rule mt-[8px] h-[5px] w-[5px] shrink-0 rounded-full" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 flex justify-end border-t border-[#262626] pt-4">
                          <a
                            href={s.ctaHref}
                            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--color-gold-soft)] transition-colors hover:text-[var(--color-gold-cream)]"
                          >
                            <span>{s.ctaLabel}</span>
                            <FiArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* ================= SELL & CONSIGN (Consignment + 3-step selling combined) ================= */}
            <SellAndConsignSection />

            {/* ================= FINANCING PARTNERS ================= */}
            <FinancingSection />

            {/* ================= ABOUT ================= */}
            <section id="about" data-name="About" className={`surface-dark-cars border-t border-[#262626] ${SECTION_PAD}`}>
              <div className={`grid items-center gap-8 lg:grid-cols-12 lg:gap-12 ${WRAP}`}>
                <div className="hover-glow group overflow-hidden rounded-[14px] border border-[#262626] bg-[#0e0e0e] lg:col-span-6">
                  <LazyImage
                    src="/assets/techno-cars-office-award.webp"
                    alt="Techno Cars office and awards"
                    className="h-[260px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-[340px] lg:h-[400px]"
                  />
                </div>
                <div data-name="About / Text" className="lg:col-span-6">
                  <span className="text-style-eyebrow !text-[11px] uppercase">15+ Years In Mumbai</span>
                  <h2 className="text-style-section-heading mt-2 !text-[28px] sm:!text-[36px] lg:!text-[42px]">
                    About Techno Cars
                  </h2>
                  <div className="mt-5 flex flex-col gap-4">
                    {ABOUT_PARAGRAPHS.map((p) => (
                      <p key={p} className="text-style-body !text-[15px] !leading-[26px]">{p}</p>
                    ))}
                    <p className="text-style-subheading pt-1 !text-[20px] sm:!text-[24px]">{ABOUT_CLOSING}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* ================= BEYOND THE PURCHASE ================= */}
            <section id="beyond" data-name="Beyond the Purchase" className={`surface-black-carbon border-t border-[#262626] ${SECTION_PAD}`}>
              <div className={WRAP}>
                <div className="mx-auto max-w-[760px] text-center">
                  <h2 className="text-style-section-heading">BEYOND THE PURCHASE</h2>
                  <p className="text-style-subheading mt-4">Good ownership goes beyond the keys.</p>
                  <p className="text-style-body mt-4">
                    The relationship with your car continues long after the purchase. Techno Cars offers
                    additional services designed to support different aspects of vehicle ownership.
                  </p>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:mt-12 lg:grid-cols-4 lg:gap-6">
                  {BEYOND_ITEMS.map((item, i) => (
                    <div
                      key={item.title}
                      data-name={`Beyond / Item ${i + 1} - ${item.title}`}
                      className="hover-glow surface-tile rounded-[10px] p-4 sm:rounded-[14px] sm:p-6"
                    >
                      <div className="inline-flex items-center justify-center">
                        <ServiceIcon name={item.icon} size={36} />
                      </div>
                      <h3 className="text-style-tile-label mt-3 !text-[16px] !leading-[22px] sm:mt-5 sm:!text-[20px] sm:!leading-[28px]">
                        {item.title}
                      </h3>
                      <p className="text-style-bullet mt-1.5 !text-[12.5px] !leading-[18px] sm:mt-2 sm:!text-[14px] sm:!leading-[22px]">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ================= TRUST HIGHLIGHTS (6th image) ================= */}
            <TrustShowcase />

            {/* ================= GOOGLE REVIEWS STRIP ================= */}
            <ReviewsStrip />

            {/* ================= FOUNDER ================= */}
            <section id="founder" data-name="Founder" className={`surface-dark-cars border-t border-[#262626] ${SECTION_PAD}`}>
              <div className={`grid items-center gap-8 lg:grid-cols-12 lg:gap-12 ${WRAP}`}>
                <div data-name="Founder / Text" className="lg:col-span-6">
                  <span className="text-style-eyebrow !text-[11px] uppercase">Founder &amp; Proprietor</span>
                  <h2 className="text-style-section-heading mt-2 !text-[28px] sm:!text-[36px] lg:!text-[42px]">
                    The Founder
                  </h2>
                  <p className="text-style-subheading mt-3 !text-[20px] sm:!text-[24px]">
                    A passion for automobiles. A commitment to people.
                  </p>
                  <div className="mt-5 flex flex-col gap-4">
                    {FOUNDER_PARAGRAPHS.map((p) => (
                      <p key={p} className="text-style-body !text-[15px] !leading-[26px]">{p}</p>
                    ))}
                  </div>
                </div>
                <div
                  data-name="Founder / Photo"
                  className="hover-glow group relative overflow-hidden rounded-[14px] border border-[#262626] bg-[#0e0e0e] lg:col-span-6"
                >
                  <LazyImage
                    src="/assets/techno-cars-about.webp"
                    alt="Tilak Lakhani — Founder, Techno Cars"
                    className="h-[260px] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 sm:h-[340px] lg:h-[400px]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                    <div>
                      <span className="text-style-eyebrow block !text-[10.5px]">FOUNDER &amp; PROPRIETOR</span>
                      <span className="text-style-card-title !text-[21px]">Tilak Lakhani</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ================= LATEST CAR UPDATES ================= */}
            <LatestUpdates />

            {/* ================= CONTACT (Simple Google Review link + Elevated Contact Form) ================= */}
            <section id="contact" data-name="Contact" className={`surface-black-carbon border-t border-[#262626] ${SECTION_PAD}`}>
              <div className={WRAP}>
                <h2 className="text-style-section-heading text-center">Contact</h2>
                <div className="mt-10 grid gap-4 sm:grid-cols-3 lg:mt-14 lg:gap-6">
                  <ContactForm />

                  {CONTACT_ITEMS.map((c) => {
                    const isExternal = c.href.startsWith('http');
                    return (
                      <a
                        key={c.label}
                        href={c.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noreferrer' : undefined}
                        data-name={`Contact / ${c.label}`}
                        className="hover-glow surface-card flex items-center gap-4 rounded-[14px] p-6"
                      >
                        <span className="inline-flex shrink-0 items-center justify-center text-[var(--color-gold-soft)]">
                          <UiIcon name={c.icon} size={30} />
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
        {/* ================= FAQ (Always last, just above footer/sitemap) ================= */}
        <section id="faq" data-name="FAQ" className={`surface-dark-services border-t border-[#262626] ${SECTION_PAD}`}>
          <div className={WRAP}>
            <h2 className="text-style-section-heading text-center">FREQUENTLY ASKED QUESTIONS</h2>
            <Faq />
          </div>
        </section>

        {/* ================= FOOTER ================= */}
        <footer data-name="Footer" className="surface-black-carbon relative w-full pt-16 pb-8 lg:pt-24 lg:pb-10">
          <div className="gold-divider-thin absolute inset-x-0 top-0 h-[1px] w-full" />
          <div className={WRAP}>
            <div className="mx-auto flex max-w-[720px] flex-col items-center text-center">
              <div data-name="Footer / Logo" className="inline-block">
                <LazyImage src="/assets/techno-cars-logo.png" alt="Techno Cars" className="block h-auto w-[180px] sm:w-[216px]" />
              </div>
              <p data-name="Footer / Address" className="text-style-footer-body mt-5 inline-flex items-start justify-center gap-2 text-left sm:items-center sm:text-center">
                <span className="mt-[3px] sm:mt-0"><UiIcon name="pin" size={18} /></span>
                <span>{ADDRESS}</span>
              </p>
              <p className="mt-1 text-[13px] text-[var(--color-grey-mid)]">{OPENING_HOURS}</p>
              <a
                href="#contact"
                data-name="Footer / Button - Contact Us"
                className="btn-gold-filled text-style-button-filled mt-7 inline-flex h-12 items-center justify-center !rounded-[4px] px-9 uppercase tracking-[0.08em]"
              >
                Contact Us
              </a>
            </div>

            {/* Structured Website Sitemap Grid */}
            <nav
              aria-label="Footer sitemap"
              data-name="Footer / Sitemap"
              className="mt-14 grid grid-cols-2 gap-8 border-t border-[#262626] pt-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-10"
            >
              <div>
                <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-gold-mid)] uppercase">
                  Explore
                </h3>
                <ul className="mt-4 space-y-2.5 text-[13.5px] text-[var(--color-grey-light)]">
                  <li>
                    <a href="#top" className="transition-colors hover:text-[var(--color-gold-cream)]">Home</a>
                  </li>
                  <li>
                    <a href="#cars" className="transition-colors hover:text-[var(--color-gold-cream)]">Currently in Inventory</a>
                  </li>
                  <li>
                    <a href="#services" className="transition-colors hover:text-[var(--color-gold-cream)]">Our Services</a>
                  </li>
                  <li>
                    <a href="#sell-car" className="transition-colors hover:text-[var(--color-gold-cream)]">Sell or Consign Your Car</a>
                  </li>
                  <li>
                    <a href="#financing" className="transition-colors hover:text-[var(--color-gold-cream)]">Financing Solutions</a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-gold-mid)] uppercase">
                  Company
                </h3>
                <ul className="mt-4 space-y-2.5 text-[13.5px] text-[var(--color-grey-light)]">
                  <li>
                    <a href="#about" className="transition-colors hover:text-[var(--color-gold-cream)]">About Techno Cars</a>
                  </li>
                  <li>
                    <a href="#beyond" className="transition-colors hover:text-[var(--color-gold-cream)]">Beyond the Purchase</a>
                  </li>
                  <li>
                    <a href="#reviews" className="transition-colors hover:text-[var(--color-gold-cream)]">Customer Reviews</a>
                  </li>
                  <li>
                    <a href="#founder" className="transition-colors hover:text-[var(--color-gold-cream)]">The Founder</a>
                  </li>
                  <li>
                    <a href="#updates" className="transition-colors hover:text-[var(--color-gold-cream)]">Latest Car Updates</a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-gold-mid)] uppercase">
                  Support &amp; Links
                </h3>
                <ul className="mt-4 space-y-2.5 text-[13.5px] text-[var(--color-grey-light)]">
                  <li>
                    <a href="#faq" className="transition-colors hover:text-[var(--color-gold-cream)]">Frequently Asked Questions</a>
                  </li>
                  <li>
                    <a href="#contact" className="transition-colors hover:text-[var(--color-gold-cream)]">Contact Showroom Desk</a>
                  </li>
                  <li>
                    <a
                      href={CARWALE_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-[var(--color-gold-cream)]"
                    >
                      CarWale Dealer Profile
                    </a>
                  </li>
                  <li>
                    <a
                      href={GOOGLE_PROFILE_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-[var(--color-gold-cream)]"
                    >
                      Google Reviews (5.0 ★)
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.instagram.com/technocarsmumbai/?hl=en"
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-[var(--color-gold-cream)]"
                    >
                      Instagram Showroom Reels
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-gold-mid)] uppercase">
                  Contact Desk
                </h3>
                <ul className="mt-4 space-y-2.5 text-[13.5px] text-[var(--color-grey-light)]">
                  <li>
                    <a
                      href={`tel:${PHONE_PRIMARY.replace(/\s+/g, '')}`}
                      className="transition-colors hover:text-[var(--color-gold-cream)]"
                    >
                      {PHONE_PRIMARY}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${PHONE_SECONDARY.replace(/\s+/g, '')}`}
                      className="transition-colors hover:text-[var(--color-gold-cream)]"
                    >
                      {PHONE_SECONDARY}
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:tilak@technocars.in"
                      className="transition-colors hover:text-[var(--color-gold-cream)]"
                    >
                      tilak@technocars.in
                    </a>
                  </li>
                  <li className="pt-1 text-[12.5px] leading-[19px] text-[var(--color-grey-mid)]">
                    Andheri West, Mumbai – 400053
                  </li>
                </ul>
              </div>
            </nav>

            <div data-name="Footer / Wordmark" className="mt-12 overflow-hidden text-center lg:mt-14">
              <div className="text-style-footer-watermark">TECHNO CARS</div>
            </div>

            {/* Footer 5 Partner & Platform Logos Strip */}
            <div
              data-name="Footer / Partner Logos"
              className="mt-10 border-t border-b border-[#262626] py-7 lg:mt-12"
            >
              <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
                <div className="border-b border-[#262626] pb-3 lg:border-r lg:border-b-0 lg:pr-8 lg:pb-0">
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-gold-mid)] uppercase">
                    Official Partners
                  </span>
                </div>

                <div className="grid w-full max-w-[980px] grid-cols-2 items-center justify-items-center gap-6 sm:grid-cols-3 lg:grid-cols-5">
                  {/* 1. Saraswat Bank */}
                  <div className="inline-flex items-center gap-2.5">
                    <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
                      <circle cx="16" cy="16" r="15" fill="#1D4ED8" />
                      <path d="M16 6 L24 14 L16 26 L8 14 Z" fill="#FBBF24" />
                      <circle cx="16" cy="14.5" r="3" fill="#1D4ED8" />
                    </svg>
                    <span className="text-[14px] font-bold tracking-wide text-white">
                      Saraswat <span className="font-normal text-[var(--color-gold-cream)]">Bank</span>
                    </span>
                  </div>

                  {/* 2. CarWale */}
                  <a
                    href={CARWALE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 opacity-90 transition-opacity hover:opacity-100"
                  >
                    <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
                      <rect x="2" y="5" width="28" height="22" rx="6" fill="#D9232E" />
                      <path d="M9 19 L12 12 H20 L23 19 Z" fill="#FFFFFF" />
                      <circle cx="12" cy="20" r="2" fill="#111111" />
                      <circle cx="20" cy="20" r="2" fill="#111111" />
                    </svg>
                    <span className="text-[16px] font-bold tracking-wide text-white">
                      car<span className="text-[#D9232E]">wale</span>
                    </span>
                  </a>

                  {/* 3. Google */}
                  <a
                    href={GOOGLE_PROFILE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 opacity-90 transition-opacity hover:opacity-100"
                  >
                    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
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
                    <span className="text-[14px] font-semibold text-white">
                      Google <span className="text-[#FBBC05]">5.0 ★</span>
                    </span>
                  </a>

                  {/* 4. HDFC Bank */}
                  <div className="inline-flex items-center gap-2">
                    <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
                      <rect x="2" y="2" width="24" height="24" rx="3" fill="#ED232A" />
                      <rect x="7" y="7" width="14" height="14" fill="#FFFFFF" />
                      <rect x="10.5" y="10.5" width="7" height="7" fill="#004C8F" />
                      <rect x="13" y="2" width="2" height="5" fill="#FFFFFF" />
                      <rect x="13" y="21" width="2" height="5" fill="#FFFFFF" />
                      <rect x="2" y="13" width="5" height="2" fill="#FFFFFF" />
                      <rect x="21" y="13" width="5" height="2" fill="#FFFFFF" />
                    </svg>
                    <span className="text-[14px] font-bold tracking-wide text-white">HDFC BANK</span>
                  </div>

                  {/* 5. ICICI Bank */}
                  <div className="col-span-2 inline-flex items-center gap-2 sm:col-span-1">
                    <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
                      <circle cx="14" cy="14" r="13" fill="#F58220" />
                      <path
                        d="M14 5.5 C16.8 5.5 18.8 7.5 18.8 10.2 C18.8 13.4 14 15.8 14 22.5 C14 15.8 9.2 13.4 9.2 10.2 C9.2 7.5 11.2 5.5 14 5.5 Z"
                        fill="#971422"
                      />
                      <circle cx="14" cy="10" r="2.1" fill="#FFFFFF" />
                    </svg>
                    <span className="text-[14px] font-bold tracking-wide text-white">ICICI Bank</span>
                  </div>
                </div>
              </div>
            </div>

            <div
              data-name="Footer / Bottom Bar"
              className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between"
            >
              <p className="text-style-footer-muted">© Techno Cars. All rights reserved.</p>
              <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
                <a
                  href="https://www.instagram.com/technocarsmumbai/?hl=en"
                  target="_blank"
                  rel="noreferrer"
                  className="text-style-footer-muted inline-flex items-center gap-2 transition-colors hover:text-[var(--color-gold-cream)]"
                >
                  <InstagramLineIcon />
                  <span>Techno Cars Mumbai</span>
                </a>
                <span className="text-style-footer-muted inline-flex items-center gap-2">
                  <FacebookLineIcon />
                  <span>Techno Cars</span>
                </span>
              </div>
            </div>
          </div>
        </footer>
      </main>

      {selectedCar && (
        <CarDetailModal
          car={selectedCar}
          onClose={handleCloseCarModal}
          onContact={handleContactFromModal}
        />
      )}
    </div>
  );
}
