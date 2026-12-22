export interface InspectionMetric {
  label: string;
  score: number;
  icon: 'exterior' | 'interior' | 'engine' | 'brakes' | 'tyres';
}

export interface InspectionCategoryDetail {
  category: string;
  score: number;
  summary: string;
  checkpoints: { item: string; status: 'Passed' | 'Excellent' | 'Verified'; note?: string }[];
}

export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  generation: string;
  trim: string;
  photo: string;
  photos: { label: string; src: string; objectPosition?: string; scale?: number }[];
  price: string;
  priceNumeric: number;
  year: string;
  kilometres: string;
  fuel: string;
  engine: string;
  transmission: string;
  drive: string;
  bodyType: string;
  seats: string;
  owners: string;
  colour: string;
  colourHex: string;
  condition: string;
  registration: string;
  warranty: string;
  serviceHistory: string;
  insurance: string;
  aboutSummary: string;
  highlights: string[];
  inspectionPointsCount: number;
  inspectionMetrics: InspectionMetric[];
  inspectionDetails: InspectionCategoryDetail[];
}

function buildInspectionDetails(
  exterior: number,
  interior: number,
  engine: number,
  brakes: number,
  tyres: number,
): InspectionCategoryDetail[] {
  return [
    {
      category: 'Exterior & Paintwork',
      score: exterior,
      summary: 'Body panels, paint depth gauge readings, glass, and lighting inspected under studio lighting.',
      checkpoints: [
        { item: 'Paint thickness & panel alignment', status: 'Verified', note: 'Original factory finish verified' },
        { item: 'LED headlamps, DRLs & tail-lamps', status: 'Passed' },
        { item: 'Windshield, mirrors & sunroof seals', status: 'Excellent' },
        { item: 'Bumpers, grille & chrome trim', status: 'Passed' },
      ],
    },
    {
      category: 'Interior & Cabin Electronics',
      score: interior,
      summary: 'Upholstery, infotainment, climate control, and cabin switchgear tested across all functions.',
      checkpoints: [
        { item: 'Leather upholstery & trim condition', status: 'Excellent' },
        { item: 'Infotainment, navigation & audio system', status: 'Passed' },
        { item: 'Dual-zone / multi-zone climate control', status: 'Passed' },
        { item: 'Instrument cluster & steering controls', status: 'Verified', note: 'Zero warning faults' },
      ],
    },
    {
      category: 'Engine & Transmission',
      score: engine,
      summary: 'OBD diagnostic scan, cold-start behaviour, fluid levels, and gearbox shifts verified.',
      checkpoints: [
        { item: 'OBD-II ECU & fault code scan', status: 'Verified', note: 'Clean scan, 0 active DTCs' },
        { item: 'Engine idle smoothness & mounts', status: 'Excellent' },
        { item: 'Automatic / manual gearbox response', status: 'Passed' },
        { item: 'Cooling system & fluid integrity', status: 'Passed' },
      ],
    },
    {
      category: 'Undercarriage & Brakes',
      score: brakes,
      summary: 'Chassis frame, suspension arms, steering rack, and brake pad/rotor wear measured.',
      checkpoints: [
        { item: 'Chassis & underbody corrosion check', status: 'Verified', note: 'No accidental frame repair' },
        { item: 'Front & rear brake pads and discs', status: 'Passed' },
        { item: 'Shock absorbers & air/coil suspension', status: 'Excellent' },
        { item: 'Steering rack & alignment stability', status: 'Passed' },
      ],
    },
    {
      category: 'Tyres, Rims & Safety',
      score: tyres,
      summary: 'Tread depth, sidewall health, alloy condition, airbags, and ABS/ESP systems validated.',
      checkpoints: [
        { item: 'Tyre tread depth (all 4 + spare)', status: 'Excellent', note: 'Healthy remaining tread' },
        { item: 'Alloy rims & wheel balancing', status: 'Passed' },
        { item: 'Airbags, ABS, ESP & parking sensors', status: 'Verified' },
        { item: 'Odometer & service record match', status: 'Verified' },
      ],
    },
  ];
}

// Current showroom inventory — placeholder studio photos in public/assets/cars/ ready to swap with real showroom shots.
export const CARS: Car[] = [
  {
    id: 'mercedes-c-class-2019-blue',
    name: '2019 Mercedes-Benz C-Class (Blue)',
    brand: 'Mercedes-Benz',
    model: 'Mercedes-Benz C-Class',
    generation: 'W205 Facelift (2019+)',
    trim: 'Progressive / Avantgarde',
    photo: '/assets/cars/c200-prime/01-front34.webp',
    photos: [
      { label: 'Front 3/4', src: '/assets/cars/c200-prime/01-front34.webp' },
      { label: 'Side Profile', src: '/assets/cars/c200-prime/02-side.webp' },
      { label: 'Interior', src: '/assets/cars/c200-prime/03-interior.webp' },
      { label: 'Front Detail', src: '/assets/cars/c200-prime/04-front.webp' },
      { label: 'Rear 3/4', src: '/assets/cars/c200-prime/05-rear34.webp' },
    ],
    price: '₹32,50,000',
    priceNumeric: 3250000,
    year: '2019',
    kilometres: '34,000 km',
    fuel: 'Diesel / Petrol',
    engine: '2.0L Turbo Inline-4 · 194 HP',
    transmission: '9G-TRONIC Automatic',
    drive: 'RWD',
    bodyType: 'Sedan 4-doors',
    seats: '5 seats',
    owners: 'Single Owner',
    colour: 'Cavansite Blue',
    colourHex: '#1D3C6E',
    condition: 'Showroom Condition',
    registration: 'Mumbai Registered (MH)',
    warranty: 'Extended Warranty Available',
    serviceHistory: 'Authorised Mercedes-Benz Records',
    insurance: 'Comprehensive Active',
    aboutSummary:
      'Finished in striking Cavansite Blue, this 2019 Mercedes-Benz C-Class blends agile urban poise with refined executive cabin comfort. Carefully maintained with verified service records and inspected across our 360° checkpoint protocol at Techno Cars, Andheri West.',
    highlights: [
      'LED High Performance headlamps & signature DRLs',
      'Panoramic sunroof with ambient cabin lighting',
      'Memory power seats & dual-zone THERMATIC climate control',
      '9G-TRONIC automatic with paddle shifters & Dynamic Select',
    ],
    inspectionPointsCount: 218,
    inspectionMetrics: [
      { label: 'Exterior condition', score: 98, icon: 'exterior' },
      { label: 'Interior condition', score: 100, icon: 'interior' },
      { label: 'Engine & Transmission', score: 100, icon: 'engine' },
      { label: 'Undercarriage & Brakes', score: 97, icon: 'brakes' },
      { label: 'Tyres & Rims', score: 96, icon: 'tyres' },
    ],
    inspectionDetails: buildInspectionDetails(98, 100, 100, 97, 96),
  },
  {
    id: 'mercedes-e200',
    name: 'Mercedes-Benz E-Class E200',
    brand: 'Mercedes-Benz',
    model: 'Mercedes-Benz E200',
    generation: 'V213 Long Wheelbase',
    trim: 'Expression / Exclusive',
    photo: '/assets/cars/mercedes-e200.jpg',
    photos: [
      { label: 'Full Exterior', src: '/assets/cars/mercedes-e200.jpg', objectPosition: '50% 50%', scale: 1 },
      { label: 'Front Detail', src: '/assets/cars/mercedes-e200.jpg', objectPosition: '28% 58%', scale: 1.48 },
      { label: 'Alloy & Side', src: '/assets/cars/mercedes-e200.jpg', objectPosition: '68% 66%', scale: 1.48 },
      { label: 'Cabin & Roofline', src: '/assets/cars/mercedes-e200.jpg', objectPosition: '58% 36%', scale: 1.45 },
    ],
    price: '₹49,90,000',
    priceNumeric: 4990000,
    year: '2021',
    kilometres: '26,500 km',
    fuel: 'Petrol',
    engine: '2.0L Turbo Petrol · 197 HP',
    transmission: '9G-TRONIC Automatic',
    drive: 'RWD',
    bodyType: 'LWB Executive Sedan',
    seats: '5 seats',
    owners: 'Single Owner',
    colour: 'Obsidian Black',
    colourHex: '#18181B',
    condition: 'Showroom Condition',
    registration: 'Mumbai Registered (MH)',
    warranty: 'Extended Warranty Available',
    serviceHistory: 'Verified Authorised Service History',
    insurance: 'Comprehensive Active',
    aboutSummary:
      'Designed around chauffeur-driven serenity, the Mercedes-Benz E200 Long Wheelbase delivers generous rear legroom, whisper-quiet cabin insulation, and smooth turbo-petrol refinement. Personally vetted by Tilak Lakhani for provenance and mechanical health.',
    highlights: [
      'Long Wheelbase rear executive lounge seating with recline',
      'Widescreen dual-display cockpit & Burmester surround audio',
      '64-colour ambient lighting & panoramic sliding sunroof',
      '360° surround camera with active parking assist',
    ],
    inspectionPointsCount: 218,
    inspectionMetrics: [
      { label: 'Exterior condition', score: 99, icon: 'exterior' },
      { label: 'Interior condition', score: 100, icon: 'interior' },
      { label: 'Engine & Transmission', score: 100, icon: 'engine' },
      { label: 'Undercarriage & Brakes', score: 99, icon: 'brakes' },
      { label: 'Tyres & Rims', score: 98, icon: 'tyres' },
    ],
    inspectionDetails: buildInspectionDetails(99, 100, 100, 99, 98),
  },
  {
    id: 'mercedes-e350',
    name: 'Mercedes-Benz E-Class E350',
    brand: 'Mercedes-Benz',
    model: 'Mercedes-Benz E350',
    generation: 'V213 Long Wheelbase',
    trim: 'E350d Exclusive',
    photo: '/assets/cars/mercedes-e350.jpg',
    photos: [
      { label: 'Full Exterior', src: '/assets/cars/mercedes-e350.jpg', objectPosition: '50% 50%', scale: 1 },
      { label: 'Front Detail', src: '/assets/cars/mercedes-e350.jpg', objectPosition: '28% 58%', scale: 1.48 },
      { label: 'Alloy & Side', src: '/assets/cars/mercedes-e350.jpg', objectPosition: '68% 66%', scale: 1.48 },
      { label: 'Cabin & Roofline', src: '/assets/cars/mercedes-e350.jpg', objectPosition: '58% 36%', scale: 1.45 },
    ],
    price: '₹54,50,000',
    priceNumeric: 5450000,
    year: '2021',
    kilometres: '31,000 km',
    fuel: 'Diesel',
    engine: '3.0L Inline-6 Turbo · 286 HP',
    transmission: '9G-TRONIC Automatic',
    drive: 'RWD',
    bodyType: 'LWB Executive Sedan',
    seats: '5 seats',
    owners: 'Single Owner',
    colour: 'Iridium Silver',
    colourHex: '#B9C0C8',
    condition: 'Showroom Condition',
    registration: 'Mumbai Registered (MH)',
    warranty: 'Extended Warranty Available',
    serviceHistory: 'Complete Service Records Verified',
    insurance: 'Comprehensive Active',
    aboutSummary:
      'Powered by Mercedes-Benz’s silky six-cylinder engine paired with AIR BODY CONTROL air suspension, the E350 pairs effortless highway authority with flagship rear-cabin comfort. Ideal for enthusiasts and executives alike.',
    highlights: [
      '3.0L six-cylinder performance with 600 Nm torque',
      'AIR BODY CONTROL adaptive air suspension',
      'Rear wireless charging, memory seats & sunblinds',
      'MULTIBEAM LED headlamps & Burmester audio',
    ],
    inspectionPointsCount: 218,
    inspectionMetrics: [
      { label: 'Exterior condition', score: 97, icon: 'exterior' },
      { label: 'Interior condition', score: 99, icon: 'interior' },
      { label: 'Engine & Transmission', score: 100, icon: 'engine' },
      { label: 'Undercarriage & Brakes', score: 98, icon: 'brakes' },
      { label: 'Tyres & Rims', score: 97, icon: 'tyres' },
    ],
    inspectionDetails: buildInspectionDetails(97, 99, 100, 98, 97),
  },
  {
    id: 'mercedes-s350',
    name: 'Mercedes-Benz S-Class S350',
    brand: 'Mercedes-Benz',
    model: 'Mercedes-Benz S350',
    generation: 'W222 / V222 Flagship',
    trim: 'S350d L',
    photo: '/assets/cars/mercedes-s350.jpg',
    photos: [
      { label: 'Full Exterior', src: '/assets/cars/mercedes-s350.jpg', objectPosition: '50% 50%', scale: 1 },
      { label: 'Front Detail', src: '/assets/cars/mercedes-s350.jpg', objectPosition: '28% 58%', scale: 1.48 },
      { label: 'Alloy & Side', src: '/assets/cars/mercedes-s350.jpg', objectPosition: '68% 66%', scale: 1.48 },
      { label: 'Cabin & Roofline', src: '/assets/cars/mercedes-s350.jpg', objectPosition: '58% 36%', scale: 1.45 },
    ],
    price: '₹78,00,000',
    priceNumeric: 7800000,
    year: '2020',
    kilometres: '24,000 km',
    fuel: 'Diesel',
    engine: '3.0L Inline-6 Turbo · 286 HP',
    transmission: '9G-TRONIC Automatic',
    drive: 'RWD',
    bodyType: 'Flagship Saloon',
    seats: '5 seats',
    owners: 'Single Owner',
    colour: 'Obsidian Black',
    colourHex: '#121215',
    condition: 'Concours Condition',
    registration: 'Mumbai Registered (MH)',
    warranty: 'Extended Warranty Available',
    serviceHistory: 'Full Mercedes-Benz Franchise History',
    insurance: 'Zero-Dep Comprehensive Active',
    aboutSummary:
      'The undisputed benchmark in flagship luxury motoring. This low-mileage Mercedes-Benz S350 features Nappa leather executive seating, AIRMATIC suspension, soft-close doors, and whisper-quiet refinement ready for immediate showroom delivery.',
    highlights: [
      'AIRMATIC air suspension & chauffeur package',
      'Rear executive reclining seats with footrest & massage',
      'Soft-close doors, Burmester 3D sound & ambient lighting',
      'Verified low-kilometre history with single ownership',
    ],
    inspectionPointsCount: 218,
    inspectionMetrics: [
      { label: 'Exterior condition', score: 99, icon: 'exterior' },
      { label: 'Interior condition', score: 100, icon: 'interior' },
      { label: 'Engine & Transmission', score: 100, icon: 'engine' },
      { label: 'Undercarriage & Brakes', score: 100, icon: 'brakes' },
      { label: 'Tyres & Rims', score: 98, icon: 'tyres' },
    ],
    inspectionDetails: buildInspectionDetails(99, 100, 100, 100, 98),
  },
  {
    id: 'mini-cooper',
    name: 'Mini Cooper',
    brand: 'Mini',
    model: 'Mini Cooper',
    generation: 'F56 / F57 Series',
    trim: 'Cooper S',
    photo: '/assets/cars/mini-cooper.jpg',
    photos: [
      { label: 'Full Exterior', src: '/assets/cars/mini-cooper.jpg', objectPosition: '50% 50%', scale: 1 },
      { label: 'Front Detail', src: '/assets/cars/mini-cooper.jpg', objectPosition: '30% 58%', scale: 1.48 },
      { label: 'Alloy & Side', src: '/assets/cars/mini-cooper.jpg', objectPosition: '68% 66%', scale: 1.48 },
      { label: 'Cabin & Roofline', src: '/assets/cars/mini-cooper.jpg', objectPosition: '54% 34%', scale: 1.45 },
    ],
    price: '₹34,90,000',
    priceNumeric: 3490000,
    year: '2021',
    kilometres: '19,500 km',
    fuel: 'Petrol',
    engine: '2.0L TwinPower Turbo · 192 HP',
    transmission: '7-Speed DCT Automatic',
    drive: 'FWD',
    bodyType: 'Premium Hatchback',
    seats: '4 seats',
    owners: 'Single Owner',
    colour: 'British Racing Green',
    colourHex: '#0F4D2D',
    condition: 'Showroom Condition',
    registration: 'Mumbai Registered (MH)',
    warranty: 'Extended Warranty Available',
    serviceHistory: 'Authorised MINI Service Records',
    insurance: 'Comprehensive Active',
    aboutSummary:
      'Iconic go-kart handling wrapped in unmistakable British character. Finished in classic British Racing Green with contrast white roof and Union Jack LED tail-lamps, this low-mileage Mini Cooper brings pure driving joy to Mumbai streets.',
    highlights: [
      '2.0L TwinPower Turbo with Sport & Green driving modes',
      'Signature Union Jack LED tail-lamps & contrast roof',
      'Harman Kardon audio & panoramic glass roof',
      'Toggle-switch cockpit with Head-Up Display',
    ],
    inspectionPointsCount: 218,
    inspectionMetrics: [
      { label: 'Exterior condition', score: 98, icon: 'exterior' },
      { label: 'Interior condition', score: 100, icon: 'interior' },
      { label: 'Engine & Transmission', score: 99, icon: 'engine' },
      { label: 'Undercarriage & Brakes', score: 98, icon: 'brakes' },
      { label: 'Tyres & Rims', score: 97, icon: 'tyres' },
    ],
    inspectionDetails: buildInspectionDetails(98, 100, 99, 98, 97),
  },
  {
    id: 'toyota-land-cruiser',
    name: 'Toyota Land Cruiser',
    brand: 'Toyota',
    model: 'Toyota Land Cruiser',
    generation: 'LC 200 ZX / VX Series',
    trim: 'V8 4WD',
    photo: '/assets/cars/land-cruiser.jpg',
    photos: [
      { label: 'Full Exterior', src: '/assets/cars/land-cruiser.jpg', objectPosition: '50% 50%', scale: 1 },
      { label: 'Front Detail', src: '/assets/cars/land-cruiser.jpg', objectPosition: '28% 56%', scale: 1.45 },
      { label: 'Alloy & Side', src: '/assets/cars/land-cruiser.jpg', objectPosition: '68% 66%', scale: 1.45 },
      { label: 'Cabin & Roofline', src: '/assets/cars/land-cruiser.jpg', objectPosition: '56% 36%', scale: 1.42 },
    ],
    price: '₹1,45,00,000',
    priceNumeric: 14500000,
    year: '2019',
    kilometres: '36,000 km',
    fuel: 'Diesel',
    engine: '4.5L Twin-Turbo V8 · 262 HP',
    transmission: '6-Speed Automatic',
    drive: 'Full-Time 4WD',
    bodyType: 'Full-Size Luxury SUV',
    seats: '7 seats',
    owners: 'Single Owner',
    colour: 'Pearl White',
    colourHex: '#F2F3F5',
    condition: 'Collector Grade',
    registration: 'Mumbai Registered (MH)',
    warranty: 'Inspection & Service Certified',
    serviceHistory: 'Authorised Toyota Service Records',
    insurance: 'Comprehensive Active',
    aboutSummary:
      'Commanding presence meets legendary go-anywhere engineering. This carefully preserved Pearl White Toyota Land Cruiser offers V8 torque, Hydraulic Kinetic Dynamic Suspension, and seven-seat comfort backed by verified provenance at Techno Cars.',
    highlights: [
      '4.5L V8 Twin-Turbo Diesel with full-time 4WD & Crawl Control',
      'Four-zone climate control & ventilated semi-aniline leather',
      'JBL Synthesis premium audio & rear entertainment displays',
      '360° Multi-Terrain Monitor & hydraulic height control',
    ],
    inspectionPointsCount: 218,
    inspectionMetrics: [
      { label: 'Exterior condition', score: 98, icon: 'exterior' },
      { label: 'Interior condition', score: 99, icon: 'interior' },
      { label: 'Engine & Transmission', score: 100, icon: 'engine' },
      { label: 'Undercarriage & Brakes', score: 99, icon: 'brakes' },
      { label: 'Tyres & Rims', score: 98, icon: 'tyres' },
    ],
    inspectionDetails: buildInspectionDetails(98, 99, 100, 99, 98),
  },
];

export interface Brand {
  name: string;
  slug: string;
  hasLogo: boolean;
}

const LOGO_SLUGS = new Set([
  'maruti-suzuki', 'tata', 'mahindra', 'toyota', 'hyundai', 'kia', 'mg', 'bmw', 'skoda', 'honda',
  'renault', 'volkswagen', 'mercedes-benz', 'land-rover', 'nissan', 'jsw', 'audi', 'citroen',
  'vinfast', 'jeep', 'byd', 'mini', 'lexus', 'porsche', 'volvo', 'lamborghini', 'rolls-royce',
  'jaguar', 'tesla', 'ferrari', 'force-motors', 'maserati', 'denza', 'bentley', 'aston-martin',
  'mclaren',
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
  'For over 15 years, Techno Cars has helped Mumbai drivers discover, buy, and own carefully selected pre-owned luxury automobiles with complete confidence — backed by verified ownership history and personalised guidance.',
  'Founded by Tilak Lakhani, we bring vehicle trading, financing, exchange, insurance, and after-sales ownership support together under one roof.',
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
  ctaLabel: string;
  ctaHref: string;
}[] = [
  {
    title: 'BUY & SELL CARS',
    line: 'Find your next automobile or move on from your existing one.',
    icon: 'trading',
    image: '/assets/service-buy-sell.jpg',
    align: 'top',
    points: [
      'Pre-owned luxury car trading',
      'New car purchase assistance',
      'Used car exchange',
      'Vehicle valuation and selling assistance',
    ],
    ctaLabel: 'Browse Stock',
    ctaHref: '#cars',
  },
  {
    title: 'FINANCING SOLUTIONS',
    line: 'Explore financing options that make your next purchase easier.',
    icon: 'car-loans',
    image: '/assets/service-financing.jpg',
    align: 'bottom',
    points: [
      'Used car loans',
      'New car financing assistance',
      'Authorised Direct Selling Agent (DSA) for banking partners',
      'Loans against existing cars',
    ],
    ctaLabel: 'Explore Financing',
    ctaHref: '#financing',
  },
  {
    title: 'INSURANCE & WARRANTY',
    line: 'Solutions that help you plan for the responsibilities of vehicle ownership.',
    icon: 'insurance',
    image: '/assets/service-insurance.jpg',
    align: 'top',
    points: ['Car insurance assistance', 'Vehicle warranty options'],
    ctaLabel: 'Get Assistance',
    ctaHref: '#contact',
  },
  {
    title: 'PAINT PROTECTION',
    line: 'Preserve the finish of your automobile with dedicated protection solutions.',
    icon: 'ppf',
    image: '/assets/service-ppf.jpg',
    align: 'bottom',
    points: ['Paint Protection Film (PPF)'],
    ctaLabel: 'Enquire About PPF',
    ctaHref: '#contact',
  },
  {
    title: 'OWNERSHIP & SERVICE SUPPORT',
    line: 'Guidance that extends beyond the purchase.',
    icon: 'service-advice',
    image: '/assets/service-support.jpg',
    align: 'top',
    points: ['Vehicle service advice', 'Maintenance guidance'],
    ctaLabel: 'Contact Us',
    ctaHref: '#contact',
  },
];

export const BEYOND_ITEMS: { title: string; text: string; icon: 'insurance' | 'warranty' | 'ppf' | 'service-advice' }[] = [
  { title: 'Insurance', text: 'Explore suitable insurance solutions for your vehicle.', icon: 'insurance' },
  { title: 'Warranty', text: 'Access available vehicle warranty options for added ownership support.', icon: 'warranty' },
  { title: 'Paint Protection Film', text: "Protect your vehicle's exterior finish with PPF solutions.", icon: 'ppf' },
  { title: 'Service Advice', text: 'Get guidance on servicing and maintaining your automobile.', icon: 'service-advice' },
];

export const FOUNDER_PARAGRAPHS = [
  'For Tilak Lakhani, automobiles have always been more than machines. A lifelong passion for cars became the foundation of Techno Cars — built on personal attention, honest product knowledge, and lasting customer relationships.',
  'His philosophy remains simple: a dealership should do more than close a deal. It should deliver an experience customers feel confident returning to.',
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'What kind of vehicles does Techno Cars deal in?',
    a: 'We specialise in carefully selected, low-mileage pre-owned luxury and premium automobiles — from Mercedes-Benz and Mini Cooper to Land Cruiser SUVs. We also assist customers with new car purchases.',
  },
  {
    q: "What makes Techno Cars' pre-owned vehicles different?",
    a: 'We focus on single-owner, less-driven vehicles with verified service history, background checks, and a comprehensive 360° / 218-point inspection before showroom display.',
  },
  {
    q: 'Can I sell or exchange my existing car?',
    a: 'Yes! We offer instant car valuation, direct purchase, consignment support, and seamless vehicle exchange options when upgrading to your next car.',
  },
  {
    q: 'Does Techno Cars provide car financing?',
    a: 'Absolutely. As an authorised Direct Selling Agent (DSA) partnered with Saraswat Bank and leading Indian banks, we arrange competitive used & new car loans with fast documentation.',
  },
  {
    q: 'What is your warranty and inspection policy?',
    a: 'Every car undergoes a detailed multi-point mechanical, paint, and diagnostic inspection, with optional extended warranty and comprehensive insurance assistance available.',
  },
  {
    q: 'What documents are needed to buy a car in Mumbai?',
    a: 'For cash purchases: PAN Card, Aadhaar Card, and local address proof. For bank financing: add 3 months salary slips or latest ITR and 6 months bank statements. We handle all RTO transfer paperwork in-house.',
  },
  {
    q: 'Can I get a loan against my existing vehicle or PPF protection?',
    a: 'Yes. We assist with loans against existing vehicles subject to lender terms, as well as Paint Protection Film (PPF) and ongoing service guidance.',
  },
  {
    q: 'Where is Techno Cars located and what are your hours?',
    a: 'We are located at Shop No. 5, Skydeck, Oberoi Complex, Shastri Nagar, Andheri West, Mumbai - 400053, open Monday to Sunday from 10:30 AM to 8:00 PM.',
  },
];

export const ADDRESS = 'Shop No. 5, Skydeck, Oberoi Complex, Shastri Nagar, Andheri West, Mumbai - 400053';
export const OPENING_HOURS = 'Mon – Sun: 10:30 AM – 8:00 PM';
export const PHONE_PRIMARY = '+91 98190 00275';
export const PHONE_SECONDARY = '+91 95940 00275';
export const CARWALE_URL = 'https://www.carwale.com/used/mumbai/dealers/techno-cars/';
export const GOOGLE_PROFILE_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  'Techno Cars, Shop No. 5, Skydeck, Oberoi Complex, Shastri Nagar, Andheri West, Mumbai - 400053',
)}`;

export interface GoogleReview {
  id: string;
  author: string;
  initials: string;
  rating: number;
  date: string;
  carBought?: string;
  text: string;
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-1',
    author: 'Rohan Malhotra',
    initials: 'RM',
    rating: 5,
    date: '2 weeks ago',
    carBought: 'Mercedes-Benz E-Class',
    text: 'Bought my Mercedes from Tilak and the entire experience was effortless. Genuine low-kilometre stock, complete service records shown upfront, and RTO transfer handled without a single follow-up.',
  },
  {
    id: 'rev-2',
    author: 'Siddharth Mehta',
    initials: 'SM',
    rating: 5,
    date: '1 month ago',
    carBought: 'Luxury Sedan',
    text: 'One of the most trustworthy pre-owned luxury car dealers in Andheri West. No pushy sales talk—they arranged my Saraswat Bank car loan quickly and delivered the car spotless.',
  },
  {
    id: 'rev-3',
    author: 'Ananya Deshmukh',
    initials: 'AD',
    rating: 5,
    date: '2 months ago',
    carBought: 'Mini Cooper',
    text: 'Sold my old car and upgraded through Techno Cars. Valuation was fair, paperwork was crystal clear, and Tilak personally ensured every checkpoint was explained before delivery.',
  },
  {
    id: 'rev-4',
    author: 'Vikramjit Singh',
    initials: 'VS',
    rating: 5,
    date: '3 months ago',
    carBought: 'Mercedes-Benz C-Class',
    text: 'Five-star hospitality from the first call to picking up the keys. Every vehicle in their collection is genuinely clean and single-owner. Highly recommend visiting the Andheri West showroom.',
  },
  {
    id: 'rev-5',
    author: 'Karan Kapoor',
    initials: 'KK',
    rating: 5,
    date: '4 months ago',
    carBought: 'SUV Purchase',
    text: 'Great transparency on vehicle history, insurance renewal, and financing options. Tilak’s long-term after-sales advice makes Techno Cars stand apart from typical used-car dealers.',
  },
];

export interface FinancingPartner {
  name: string;
  shortLabel: string;
  featured?: boolean;
  accentColor: string;
  tagline: string;
}

export const FINANCING_PARTNERS: FinancingPartner[] = [
  {
    name: 'Saraswat Bank',
    shortLabel: 'SARASWAT BANK',
    featured: true,
    accentColor: '#1D4ED8',
    tagline: 'Official Banking Partner · Authorised DSA',
  },
  {
    name: 'HDFC Bank',
    shortLabel: 'HDFC BANK',
    accentColor: '#004C8F',
    tagline: 'Auto Loan Partner',
  },
  {
    name: 'ICICI Bank',
    shortLabel: 'ICICI BANK',
    accentColor: '#F58220',
    tagline: 'Pre-Owned Luxury Finance',
  },
  {
    name: 'Axis Bank',
    shortLabel: 'AXIS BANK',
    accentColor: '#97144D',
    tagline: 'Quick Approval Loans',
  },
  {
    name: 'Kotak Mahindra Prime',
    shortLabel: 'KOTAK PRIME',
    accentColor: '#ED1C24',
    tagline: 'Car Finance & Refinancing',
  },
  {
    name: 'State Bank of India',
    shortLabel: 'SBI AUTO',
    accentColor: '#2563EB',
    tagline: 'Preferred Interest Rates',
  },
];

export type UpdateTab = 'news' | 'videos';

export type PublisherKey =
  | 'indian-express'
  | 'zee-biz'
  | 'ndtv-auto'
  | 'hindustan-times'
  | 'autocar-india';

export interface CarUpdate {
  id: string;
  tab: UpdateTab;
  title: string;
  author: string;
  date: string;
  summary: string;
  image: string;
  url?: string;
  publisherKey?: PublisherKey;
  publisherTag?: string;
  videoUrl?: string;
}

export const UPDATE_TABS: { key: UpdateTab; label: string }[] = [
  { key: 'news', label: 'Car News' },
  { key: 'videos', label: 'Videos' },
];

export const CAR_UPDATES: CarUpdate[] = [
  {
    id: 'news-1',
    tab: 'news',
    title: 'Selling an Old Car from January 1? What Changes Under Central Motor Vehicles Rules',
    author: 'The Indian Express',
    date: 'Policy Update',
    summary:
      'MoRTH’s digitised VAHAN transfer rules introduce Form 29C, a 10-day reclaim window, and strict clearance of pending challans, RC, insurance, and PUC.',
    image: '',
    url: 'https://indianexpress.com/article/cities/mumbai/selling-old-car-january-1-central-motor-vehicles-rules-11007990/',
    publisherKey: 'indian-express',
    publisherTag: 'Mumbai · CMV Rules',
  },
  {
    id: 'news-2',
    tab: 'news',
    title: 'Buying a Second-Hand Car in 2027? Know the New Ownership Transfer Rules',
    author: 'Zee Business',
    date: '2027 Guide',
    summary:
      'Updated Central Motor Vehicles Rules mandate valid RC, insurance, PUC, digital Form 29C/29CA tracking, and transparent authorised dealer transfer timelines.',
    image: '',
    url: 'https://www.zeebiz.com/economy-infra/policy-initiatives/news-buying-a-second-hand-car-in-2027-know-the-new-ownership-transfer-rules-under-central-motor-vehicles-rules-407028',
    publisherKey: 'zee-biz',
    publisherTag: 'Ownership Transfer',
  },
  {
    id: 'news-3',
    tab: 'news',
    title: 'India-EU FTA: What It Means for BMW, Audi & Luxury Car Buyers',
    author: 'NDTV Auto',
    date: 'Luxury Market',
    summary:
      'Gradual import-duty reductions from up to 110% toward 10% under annual quotas are set to expand CBU availability for European luxury car enthusiasts.',
    image: '',
    url: 'https://www.ndtv.com/auto/india-eu-fta-what-it-means-for-bmw-audi-and-luxury-car-buyers-12476335',
    publisherKey: 'ndtv-auto',
    publisherTag: 'Luxury Imports',
  },
  {
    id: 'news-4',
    tab: 'news',
    title: 'Skoda India to Hike Vehicle Prices by Up to 3% from Jan 1, Joining Maruti & Hyundai',
    author: 'Hindustan Times',
    date: 'Market News',
    summary:
      'Rising input and operational costs prompt up to 3% price revisions across new cars, reinforcing strong value for verified pre-owned luxury automobiles.',
    image: '',
    url: 'https://www.hindustantimes.com/business/skoda-india-to-hike-vehicle-prices-by-up-to-3-from-january-1-following-hyundai-maruti-suzuki-101797495044935.html',
    publisherKey: 'hindustan-times',
    publisherTag: 'Price Revision',
  },
  {
    id: 'news-5',
    tab: 'news',
    title: 'Upcoming Tata Launches and Debuts Slated for 2027',
    author: 'Autocar India',
    date: '2027 Roadmap',
    summary:
      'Next-gen Tata Nexon, 3-row Safari EV, and the flagship Avinya electric luxury series headline Tata Motors’ upcoming 2027 lineup.',
    image: '',
    url: 'https://www.autocarindia.com/car-news/upcoming-tata-launches-and-debuts-in-2027-441595',
    publisherKey: 'autocar-india',
    publisherTag: '2027 Debuts',
  },
  {
    id: 'videos-1',
    tab: 'videos',
    title: 'Techno Cars Reel 01 · Showroom Luxury Spotlight',
    author: 'Techno Cars Reels',
    date: 'Reel #1',
    summary: 'Inside Techno Cars Mumbai — curated luxury automobiles, personalised guidance, and showroom delivery standards.',
    image: '/assets/service-studio-wheel.jpg',
    videoUrl: '/assets/reel/reel-1.mp4',
  },
  {
    id: 'videos-2',
    tab: 'videos',
    title: 'Techno Cars Reel 02 · Pre-Owned Excellence & Inspection',
    author: 'Techno Cars Reels',
    date: 'Reel #2',
    summary: 'A closer look at how our team inspects paintwork, cabin electronics, and verified service records.',
    image: '/assets/service-studio-ppf.jpg',
    videoUrl: '/assets/reel/reel-2.mp4',
  },
  {
    id: 'videos-3',
    tab: 'videos',
    title: 'Techno Cars Reel 03 · Seamless Buying & Financing',
    author: 'Techno Cars Reels',
    date: 'Reel #3',
    summary: 'Discover how Saraswat Bank DSA financing and in-house RTO ownership transfer make upgrading effortless.',
    image: '/assets/service-studio-trading.jpg',
    videoUrl: '/assets/reel/reel-3.mp4',
  },
  {
    id: 'videos-4',
    tab: 'videos',
    title: 'Techno Cars Reel 04 · Behind the Wheel in Mumbai',
    author: 'Techno Cars Reels',
    date: 'Reel #4',
    summary: 'Highlights from our Andheri West collection — low-mileage luxury sedans and SUVs ready for test drives.',
    image: '/assets/techno-cars-showroom.jpg',
    videoUrl: '/assets/reel/reel-4.mp4',
  },
];
