export interface Car {
  id: string;
  name: string;
  photo: string;
  price: string;
  year: string;
  kilometres: string;
  fuel: string;
  transmission: string;
  owners: string;
  colour: string;
}

// Cars 1-5 inventory listings.
export const CARS: Car[] = [
  {
    id: 'creta-sxo',
    name: 'Hyundai Creta SX(O) 1.6 Petrol Automatic',
    photo: '/assets/creta-white-front.jpg',
    price: '₹8,90,000',
    year: '2019',
    kilometres: '38,000 km',
    fuel: 'Petrol',
    transmission: 'Automatic',
    owners: 'Single Owner',
    colour: 'White',
  },
  {
    id: 'creta-red',
    name: '2018 Hyundai Creta Petrol Manual',
    photo: '/assets/creta-red-front.jpg',
    price: '₹6,75,000',
    year: '2018',
    kilometres: '25,000 km',
    fuel: 'Petrol',
    transmission: 'Manual',
    owners: 'Single Owner',
    colour: 'Red',
  },
  {
    id: 'bmw-520d',
    name: 'BMW 520d Luxury Line',
    photo: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80',
    price: '₹42,50,000',
    year: '2021',
    kilometres: '24,500 km',
    fuel: 'Diesel',
    transmission: 'Automatic',
    owners: 'Single Owner',
    colour: 'Black Sapphire',
  },
  {
    id: 'mercedes-e220d',
    name: 'Mercedes-Benz E-Class E220d',
    photo: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80',
    price: '₹48,90,000',
    year: '2021',
    kilometres: '29,000 km',
    fuel: 'Diesel',
    transmission: 'Automatic',
    owners: 'Single Owner',
    colour: 'Obsidian Black',
  },
  {
    id: 'audi-a6-technology',
    name: 'Audi A6 45 TFSI Technology',
    photo: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80',
    price: '₹44,75,000',
    year: '2022',
    kilometres: '18,200 km',
    fuel: 'Petrol',
    transmission: 'Automatic',
    owners: 'Single Owner',
    colour: 'Mythos Black',
  },
];

export interface Brand {
  name: string;
  slug: string;
  hasLogo: boolean;
}

const LOGO_SLUGS = new Set([
  'maruti-suzuki', 'tata', 'mahindra', 'toyota', 'hyundai', 'kia', 'skoda', 'honda', 'renault',
  'volkswagen', 'nissan', 'audi', 'citroen', 'jeep', 'mini', 'porsche', 'volvo', 'lamborghini',
  'tesla', 'ferrari', 'maserati', 'bentley',
]);

const BRAND_NAMES = [
  'Maruti Suzuki', 'Tata', 'Mahindra', 'Toyota', 'Hyundai', 'Kia', 'MG', 'BMW', 'Skoda', 'Honda',
  'Renault', 'Volkswagen', 'Mercedes-Benz', 'Land Rover', 'Nissan', 'JSW', 'Audi', 'Citroen',
  'VinFast', 'Jeep', 'BYD', 'Mini', 'Lexus', 'Porsche', 'Volvo', 'Lamborghini', 'Rolls-Royce',
  'Jaguar', 'Tesla', 'Ferrari', 'Force Motors', 'Maserati', 'Denza', 'Bentley', 'Aston Martin',
  'McLaren',
];

export const BRANDS: Brand[] = BRAND_NAMES.map((name) => {
  const slug = name.toLowerCase().replace(/\s+/g, '-');
  return { name, slug, hasLogo: LOGO_SLUGS.has(slug) };
});

export const ABOUT_PARAGRAPHS = [
  'At Techno Cars, our relationship with cars goes beyond the transaction.',
  'For over 15 years, we have helped customers discover, purchase and own premium automobiles with greater confidence. We specialise in carefully selected pre-owned luxury cars, with an emphasis on vehicle quality, ownership history and a personalised buying experience.',
  'Founded by Tilak Lakhani, Techno Cars is driven by a lifelong passion for automobiles and a belief that good business is built on lasting relationships.',
  'Today, we bring together vehicle trading, financing, exchange, insurance and ownership support under one roof.',
];
export const ABOUT_CLOSING = 'Because finding the right car is only the beginning.';

export type ServiceIconKey = 'trading' | 'car-loans' | 'insurance' | 'ppf' | 'service-advice';

export const SERVICES: {
  title: string;
  line: string;
  icon: ServiceIconKey;
  image: string;
  align: 'top' | 'bottom';
  points: string[];
}[] = [
  {
    title: 'BUY & SELL CARS',
    line: 'Find your next automobile or move on from your existing one.',
    icon: 'trading',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
    align: 'top',
    points: [
      'Pre-owned luxury car trading',
      'New car purchase assistance',
      'Used car exchange',
      'Vehicle valuation and selling assistance',
    ],
  },
  {
    title: 'FINANCING SOLUTIONS',
    line: 'Explore financing options that make your next purchase easier.',
    icon: 'car-loans',
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1200&q=80',
    align: 'bottom',
    points: [
      'Used car loans',
      'New car financing assistance',
      'Authorised Direct Selling Agent (DSA) for banking partners',
      'Loans against existing cars',
    ],
  },
  {
    title: 'INSURANCE & WARRANTY',
    line: 'Solutions that help you plan for the responsibilities of vehicle ownership.',
    icon: 'insurance',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80',
    align: 'top',
    points: ['Car insurance assistance', 'Vehicle warranty options'],
  },
  {
    title: 'PAINT PROTECTION',
    line: 'Preserve the finish of your automobile with dedicated protection solutions.',
    icon: 'ppf',
    image: '/assets/service-ppf-studio.jpg',
    align: 'bottom',
    points: ['Paint Protection Film (PPF)'],
  },
  {
    title: 'OWNERSHIP & SERVICE SUPPORT',
    line: 'Guidance that extends beyond the purchase.',
    icon: 'service-advice',
    image: '/assets/service-ownership-studio.jpg',
    align: 'top',
    points: ['Vehicle service advice', 'Maintenance guidance'],
  },
];

export const BEYOND_ITEMS: { title: string; text: string; icon: 'insurance' | 'warranty' | 'ppf' | 'service-advice' }[] = [
  { title: 'Insurance', text: 'Explore suitable insurance solutions for your vehicle.', icon: 'insurance' },
  { title: 'Warranty', text: 'Access available vehicle warranty options for added ownership support.', icon: 'warranty' },
  { title: 'Paint Protection Film', text: "Protect your vehicle's exterior finish with PPF solutions.", icon: 'ppf' },
  { title: 'Service Advice', text: 'Get guidance on servicing and maintaining your automobile.', icon: 'service-advice' },
];

export const FOUNDER_PARAGRAPHS = [
  'For Tilak Lakhani, automobiles have always been more than machines. A lifelong interest in cars eventually became the foundation of Techno Cars.',
  'As founder, Tilak brings a personal approach to the business, placing customer requirements, product knowledge and lasting relationships at the centre of every interaction.',
  'His philosophy is simple: a dealership should do more than facilitate a transaction. It should offer an experience that customers feel confident returning to.',
  'Today, that philosophy continues to shape how Techno Cars operates.',
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'What kind of vehicles does Techno Cars deal in?',
    a: 'We specialise in pre-owned luxury and premium automobiles. We also assist customers with new car purchases.',
  },
  {
    q: "What makes Techno Cars' pre-owned vehicles different?",
    a: 'We focus on less-driven, single-owner vehicles that undergo background verification and a comprehensive 360° checkpoint process.',
  },
  {
    q: 'Can I exchange my existing car?',
    a: 'Yes. We offer vehicle exchange assistance for customers looking to upgrade or change their automobile.',
  },
  {
    q: 'Does Techno Cars help with car loans?',
    a: 'Yes. We facilitate new and used car financing through banking relationships as an authorised DSA, subject to lender eligibility and approval.',
  },
  {
    q: 'Can I get a loan against my existing vehicle?',
    a: 'Yes. We assist with loan options against existing vehicles, subject to lender terms.',
  },
  {
    q: 'Does Techno Cars offer insurance and warranty?',
    a: 'Yes. We provide insurance assistance and available vehicle warranty options.',
  },
  {
    q: 'Does Techno Cars provide PPF?',
    a: 'Yes. We offer Paint Protection Film solutions for vehicle exterior protection.',
  },
  {
    q: 'Where is Techno Cars located?',
    a: 'We are based in Andheri West, Mumbai.',
  },
];

export const ADDRESS = 'A311, Royal Sands, Shastri Nagar, Andheri West, Mumbai - 400053';

export type UpdateTab = 'news' | 'reviews' | 'videos';

export interface CarUpdate {
  id: string;
  tab: UpdateTab;
  title: string;
  author: string;
  date: string;
  summary: string;
  image: string;
}

export const UPDATE_TABS: { key: UpdateTab; label: string }[] = [
  { key: 'news', label: 'Car News' },
  { key: 'reviews', label: 'Expert Reviews' },
  { key: 'videos', label: 'Videos' },
];

export const CAR_UPDATES: CarUpdate[] = [
  {
    id: 'news-1',
    tab: 'news',
    title: 'BMW Performance Lineup Prices Revised Across India',
    author: 'Techno Desk',
    date: '02 Dec 2026',
    summary: 'Select M Performance sedans and coupes see updated ex-showroom pricing heading into the new year.',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'news-2',
    tab: 'news',
    title: 'Mercedes-Benz Expands Certified Pre-Owned Inspection Checks',
    author: 'Techno Desk',
    date: '01 Dec 2026',
    summary: 'Luxury buyers in Mumbai increasingly prefer verified single-owner sedans with complete service history.',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'news-3',
    tab: 'news',
    title: 'Audi Updates Technology Trim Features for 2027 Lineup',
    author: 'Techno Desk',
    date: '29 Nov 2026',
    summary: 'Updated driver-assistance packages and cabin tech strengthen resale demand in the executive segment.',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'news-4',
    tab: 'news',
    title: 'Rising Demand for Low-Mileage Automatic SUVs in Mumbai',
    author: 'Techno Desk',
    date: '26 Nov 2026',
    summary: 'City commuters continue to favour well-maintained automatic crossovers for daily comfort and reliability.',
    image: '/assets/creta-white-front.jpg',
  },
  {
    id: 'reviews-1',
    tab: 'reviews',
    title: 'Pre-Owned BMW 5 Series: What Makes It a Smart Luxury Buy',
    author: 'Tilak Lakhani',
    date: '30 Nov 2026',
    summary: 'A balanced chassis, refined diesel torque, and strong build quality make the 520d a standout executive sedan.',
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'reviews-2',
    tab: 'reviews',
    title: 'Porsche Ownership Guide: Inspecting Service & Paint History',
    author: 'Techno Experts',
    date: '25 Nov 2026',
    summary: 'Key mechanical checkpoints and PPF protection tips every performance car enthusiast should verify.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'reviews-3',
    tab: 'reviews',
    title: 'Hyundai Creta SX(O) Automatic Long-Term Reliability Review',
    author: 'Techno Experts',
    date: '21 Nov 2026',
    summary: 'Why single-owner Creta automatics remain among the most dependable pre-owned SUVs in Mumbai.',
    image: '/assets/creta-red-front.jpg',
  },
  {
    id: 'reviews-4',
    tab: 'reviews',
    title: 'Executive Sedans Compared: E-Class vs A6 on Mumbai Roads',
    author: 'Techno Experts',
    date: '18 Nov 2026',
    summary: 'Rear-seat ride comfort, cabin quietness, and long-term maintenance costs compared side by side.',
    image: 'https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'videos-1',
    tab: 'videos',
    title: 'Inside Our 360° Luxury Car Inspection Process in Mumbai',
    author: 'Techno Cars Studio',
    date: '01 Dec 2026',
    summary: 'Watch how every pre-owned vehicle is checked across body, diagnostics, tyres, and ownership records.',
    image: '/assets/service-studio-wheel.jpg',
  },
  {
    id: 'videos-2',
    tab: 'videos',
    title: 'Why Paint Protection Film (PPF) Matters for Dark Finishes',
    author: 'Techno Cars Studio',
    date: '24 Nov 2026',
    summary: 'See how self-healing PPF protects gloss and matte automotive paint against city stone chips and swirls.',
    image: '/assets/service-studio-ppf.jpg',
  },
  {
    id: 'videos-3',
    tab: 'videos',
    title: 'Walkaround: Choosing Between Pre-Owned Sedans & SUVs',
    author: 'Techno Cars Studio',
    date: '19 Nov 2026',
    summary: 'A closer look at space, driving dynamics, and financing options when upgrading your next car.',
    image: '/assets/service-studio-trading.jpg',
  },
  {
    id: 'videos-4',
    tab: 'videos',
    title: 'Spotlight Tour: Sport Coupes & Collector Builds',
    author: 'Techno Cars Studio',
    date: '14 Nov 2026',
    summary: 'Design highlights, exhaust notes, and cabin craftsmanship from our recent showroom showcase.',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80',
  },
];
