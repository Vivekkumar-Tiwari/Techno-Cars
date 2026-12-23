import { useEffect, useState } from 'react';
import { FiChevronDown, FiMenu, FiX } from 'react-icons/fi';
import { PiQuotesDuotone } from 'react-icons/pi';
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
  FOUNDER_PARAGRAPHS,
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

const SITEMAP_LINKS: { label: string; href: string }[] = [
  { label: 'Home', href: '#top' },
  { label: 'Inventory', href: '#cars' },
  { label: 'Services', href: '#services' },
  { label: 'Sell / Consign', href: '#sell-car' },
  { label: 'Financing', href: '#financing' },
  { label: 'About Us', href: '#about' },
  { label: 'Beyond the Purchase', href: '#beyond' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'The Founder', href: '#founder' },
  { label: 'Updates', href: '#updates' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact Us', href: '#contact' },
];

type LegalDoc = 'terms' | 'privacy' | null;

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [sitemapOpen, setSitemapOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);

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

  // Close mobile menu / legal modal on Escape.
  useEffect(() => {
    if (!menuOpen && !legalDoc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setLegalDoc(null);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen, legalDoc]);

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
                  Inventory
                </a>
                <a href="#about" className="text-style-nav-link">
                  About Us
                </a>
                <a href="#updates" className="text-style-nav-link">
                  Updates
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
                    Inventory
                  </a>
                  <a href="#about" onClick={() => setMenuOpen(false)} className="text-style-nav-link py-1">
                    About Us
                  </a>
                  <a href="#updates" onClick={() => setMenuOpen(false)} className="text-style-nav-link py-1">
                    Updates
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

            {/* ================= SERVICES (Minimal editorial layout, no stock photos) ================= */}
            <section
              id="services"
              data-name="Services"
              className={`surface-dark-services border-t border-[#262626] ${SECTION_PAD}`}
            >
              <div className={WRAP}>
                <div className="mx-auto max-w-[700px] text-center">
                  <h2 className="text-style-section-heading">Explore our services</h2>
                  <p className="text-style-body mt-3 !text-[15px]">
                    Every part of buying, financing, protecting, and owning your car handled with care.
                  </p>
                </div>

                <div className="mt-8 overflow-hidden rounded-[16px] border border-[#2A2A2A] bg-[#141414] sm:mt-10 sm:rounded-[20px] lg:mt-14">
                  <div className="grid divide-y divide-[#262626] md:grid-cols-2 lg:grid-cols-6">
                    {SERVICES.map((s, i) => (
                      <article
                        key={s.title}
                        data-name={`Service Card ${i + 1}`}
                        className={`group relative flex flex-col justify-between p-4 transition-colors duration-300 hover:bg-[#191919] sm:p-6 lg:p-8 ${
                          i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
                        } ${i === 4 ? 'md:col-span-2' : ''} ${
                          i === 1 ? 'md:border-l md:border-[#262626]' : ''
                        } ${i === 2 ? 'lg:border-l lg:border-[#262626]' : ''} ${
                          i === 3 ? 'md:border-l-0 lg:border-l-0' : ''
                        } ${i === 4 ? 'lg:border-l lg:border-[#262626]' : ''}`}
                      >
                        <div className="gold-rule absolute top-0 left-0 h-[2px] w-full opacity-0 transition-opacity duration-300 group-hover:opacity-90" />

                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="inline-flex shrink-0 origin-left scale-90 items-center justify-center transition-transform duration-300 group-hover:-translate-y-0.5 sm:scale-100 sm:group-hover:scale-105">
                              <ServiceIcon name={s.icon} size={52} />
                            </span>
                            <span
                              className="text-[22px] leading-none font-normal tracking-[0.04em] text-[#2F2A26] transition-colors duration-300 group-hover:text-[var(--color-gold-deep)] sm:text-[32px]"
                              style={{ fontFamily: 'var(--font-heading)' }}
                            >
                              {String(i + 1).padStart(2, '0')}
                            </span>
                          </div>

                          <h3 className="text-style-card-title mt-3 !text-[16px] !leading-[22px] tracking-[0.05em] text-[var(--color-gold-cream)] sm:mt-6 sm:!text-[18px] sm:!leading-[26px]">
                            {s.title}
                          </h3>
                          <p className="text-style-body mt-1.5 !text-[13px] !leading-[20px] sm:mt-2.5 sm:!text-[14.5px] sm:!leading-[23px]">{s.line}</p>

                          <div className="my-3 h-[1px] w-10 bg-[var(--color-gold-deep)]/60 transition-all duration-300 group-hover:w-20 sm:my-5 sm:w-12" />

                          <ul className="flex flex-col gap-1.5 sm:gap-2.5">
                            {s.points.map((pt) => (
                              <li key={pt} className="text-style-bullet flex items-start gap-2 !text-[12.5px] !leading-[18px] sm:gap-2.5 sm:!text-[13.5px] sm:!leading-[21px]">
                                <span className="gold-rule mt-[7px] h-[4.5px] w-[4.5px] shrink-0 rounded-full sm:mt-[8px] sm:h-[5px] sm:w-[5px]" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </article>
                    ))}
                  </div>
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
                  <h2 className="text-style-section-heading !text-[28px] sm:!text-[36px] lg:!text-[42px]">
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
                      <div className="inline-flex items-center justify-center transition-transform duration-300 hover:-translate-y-0.5 hover:scale-105">
                        <ServiceIcon name={item.icon} size={48} />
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
              <div className={WRAP}>
                <div className="mx-auto max-w-[760px] text-center">
                  <h2 className="text-style-section-heading !text-[28px] sm:!text-[36px] lg:!text-[42px]">
                    The Founder
                  </h2>
                  <p className="text-style-subheading mt-3 !text-[19px] sm:!text-[23px]">
                    A passion for automobiles. A commitment to people.
                  </p>
                </div>

                <div className="mt-10 grid items-center gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-12">
                  <div
                    data-name="Founder / Photo"
                    className="hover-glow group overflow-hidden rounded-[14px] border border-[#262626] bg-[#0e0e0e] lg:col-span-5"
                  >
                    <LazyImage
                      src="/assets/techno-cars-about.webp"
                      alt="Tilak Lakhani - Founder, Techno Cars"
                      className="h-[260px] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 sm:h-[320px] lg:h-[330px]"
                    />
                  </div>

                  <div data-name="Founder / Text" className="lg:col-span-7">
                    <div className="mb-2 flex justify-start">
                      <PiQuotesDuotone
                        size={48}
                        aria-hidden="true"
                        className="rotate-180 text-[#E8BC91]/75 drop-shadow-[0_2px_10px_rgba(199,134,97,0.3)]"
                      />
                    </div>
                    <div className="flex flex-col gap-4">
                      {FOUNDER_PARAGRAPHS.map((p) => (
                        <p key={p} className="text-style-body !text-[15.5px] !leading-[28px] lg:!text-[17px] lg:!leading-[31px]">
                          {p}
                        </p>
                      ))}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-4">
                      <p className="text-[17px] font-semibold italic tracking-[0.01em] text-[var(--color-gold-cream)] lg:text-[19px]">
                        Tilak Lakhani, Founder &amp; Proprietor
                      </p>
                      <PiQuotesDuotone
                        size={48}
                        aria-hidden="true"
                        className="shrink-0 text-[#E8BC91]/75 drop-shadow-[0_2px_10px_rgba(199,134,97,0.3)]"
                      />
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
                <h2 className="text-style-section-heading text-center">Contact Us</h2>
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

            {/* Single-page Footer Links (divider after Contact Us button only) */}
            <div
              data-name="Footer / Single Page Links"
              className="mt-14 border-t border-[#262626] pt-8 lg:mt-16"
            >
              <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[13.5px] text-[var(--color-grey-light)]">
                  <button
                    type="button"
                    onClick={() => setLegalDoc('terms')}
                    className="transition-colors hover:text-[var(--color-gold-cream)]"
                  >
                    Terms &amp; Conditions
                  </button>
                  <button
                    type="button"
                    onClick={() => setLegalDoc('privacy')}
                    className="transition-colors hover:text-[var(--color-gold-cream)]"
                  >
                    Privacy Policy
                  </button>
                  <button
                    type="button"
                    aria-expanded={sitemapOpen}
                    onClick={() => setSitemapOpen((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--color-gold-cream)]"
                  >
                    <span>Sitemap</span>
                    <FiChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 transition-transform duration-200 ${sitemapOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13.5px] text-[var(--color-grey-light)]">
                  <a
                    href="https://www.instagram.com/technocarsmumbai/?hl=en"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[var(--color-gold-cream)]"
                  >
                    <InstagramLineIcon />
                    <span>Instagram</span>
                  </a>
                  <span className="inline-flex items-center gap-2 text-[var(--color-grey-light)]">
                    <FacebookLineIcon />
                    <span>Facebook</span>
                  </span>
                </div>
              </div>

              {sitemapOpen && (
                <nav
                  aria-label="Footer sitemap"
                  data-name="Footer / Sitemap"
                  className="mt-6 rounded-[12px] border border-[#262626] bg-[#111111]/85 p-5 sm:p-6"
                >
                  <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-[13px] text-[var(--color-grey-light)] sm:grid-cols-3 lg:grid-cols-6">
                    {SITEMAP_LINKS.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={() => setSitemapOpen(false)}
                          className="transition-colors hover:text-[var(--color-gold-cream)]"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>

            <div data-name="Footer / Wordmark" className="mt-12 overflow-hidden text-center lg:mt-14">
              <div className="text-style-footer-watermark">TECHNO CARS</div>
            </div>

            <div
              data-name="Footer / Bottom Bar"
              className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#262626] pt-6 text-center sm:flex-row sm:text-left"
            >
              <p className="text-style-footer-muted">Techno Cars. All rights reserved.</p>
              <p className="text-style-footer-muted">Andheri West, Mumbai</p>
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

      {legalDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setLegalDoc(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={legalDoc === 'terms' ? 'Terms and Conditions' : 'Privacy Policy'}
            onClick={(e) => e.stopPropagation()}
            className="surface-card relative max-h-[85vh] w-full max-w-[600px] overflow-y-auto rounded-[16px] p-6 sm:p-8"
          >
            <button
              type="button"
              aria-label="Close legal document"
              onClick={() => setLegalDoc(null)}
              className="btn-round-arrow absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center"
            >
              <FiX className="h-4 w-4" />
            </button>

            <h3 className="text-style-card-title pr-10 !text-[24px]">
              {legalDoc === 'terms' ? 'Terms & Conditions' : 'Privacy Policy'}
            </h3>

            {legalDoc === 'terms' ? (
              <div className="text-style-body mt-4 space-y-3 !text-[14px] !leading-[23px]">
                <p>
                  Vehicle listings, specifications, pricing, and availability displayed on this website are subject to
                  change without prior notice and do not constitute a binding offer until confirmed in person at Techno
                  Cars, Andheri West, Mumbai.
                </p>
                <p>
                  Indicative EMI figures, financing options, and insurance or warranty assistance are provided for
                  guidance only and remain subject to approval and terms of Saraswat Bank or respective partner
                  institutions.
                </p>
                <p>
                  All ownership transfers, valuations, and consignment agreements are governed by applicable Indian
                  motor vehicle regulations and executed upon verification of original documents.
                </p>
              </div>
            ) : (
              <div className="text-style-body mt-4 space-y-3 !text-[14px] !leading-[23px]">
                <p>
                  When you submit an inquiry through Techno Cars, we collect only the contact and vehicle details you
                  choose to share (such as your name, phone number, email address, and message) solely to respond to
                  your request.
                </p>
                <p>
                  We do not sell or rent your personal information to third parties. Details may be shared strictly with
                  authorised financing or insurance partners only when you request assistance with those services.
                </p>
                <p>
                  For questions or requests regarding your information, please contact us at{' '}
                  <a href="mailto:tilak@technocars.in" className="text-[var(--color-gold-cream)] underline">
                    tilak@technocars.in
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
