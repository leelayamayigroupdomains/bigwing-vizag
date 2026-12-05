export interface MotorcycleSpec {
  label: string;
  value: string;
}

export interface PriceBreakdown {
  variant: string;
  exShowroom: number;
  roadTax: number;
  regCharges: number;
  insurance: number;
  accessories: number;
  extendedWarranty: number;
  onRoad: number;
}

export interface Motorcycle {
  id: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  heroImage: string;
  thumbnail: string;
  gallery: string[];
  specs: MotorcycleSpec[];
  priceRange: string;
  onRoadPriceRange?: string;
  priceBreakdown?: PriceBreakdown[];
}

export const motorcycles: Motorcycle[] = [
  {
    id: 'cb750-hornet',
    name: 'Honda CB750 Hornet',
    tagline: 'Neo Sports Cafe',
    category: 'Naked',
    description:
      'The CB750 Hornet is a modern middleweight naked that delivers punchy performance with its 755cc parallel-twin engine. Sharp styling, agile handling, and a lightweight chassis make it a thrilling street fighter.',
    heroImage: '/bikes/CB750-hornet.webp',
    thumbnail: '/bikes/CB750-hornet.webp',
    gallery: ['/bikes/CB750-hornet.webp'],
    specs: [
      { label: 'Engine', value: '755cc, Liquid-cooled, Parallel-twin' },
      { label: 'Max Power', value: '90.5 HP @ 9500 rpm' },
      { label: 'Max Torque', value: '75 Nm @ 7250 rpm' },
      { label: 'Transmission', value: '6-speed' },
      { label: 'Kerb Weight', value: '190 kg' },
      { label: 'Fuel Capacity', value: '15.5 litres' },
    ],
    priceRange: 'Rs. 10,49,000',
  },
  {
    id: 'xl750-transalp',
    name: 'Honda XL750 Transalp',
    tagline: 'Adventure Touring',
    category: 'Adventure',
    description:
      'The XL750 Transalp is a versatile adventure motorcycle built for both city streets and off-road trails. Its 755cc parallel-twin engine delivers smooth, usable power while the long-travel suspension absorbs every bump.',
    heroImage: '/bikes/XL750.webp',
    thumbnail: '/bikes/XL750.webp',
    gallery: ['/bikes/XL750.webp'],
    specs: [
      { label: 'Engine', value: '755cc, Liquid-cooled, Parallel-twin' },
      { label: 'Max Power', value: '90.5 HP @ 9500 rpm' },
      { label: 'Max Torque', value: '75 Nm @ 7250 rpm' },
      { label: 'Transmission', value: '6-speed' },
      { label: 'Kerb Weight', value: '208 kg' },
      { label: 'Fuel Capacity', value: '16.9 litres' },
    ],
    priceRange: 'Rs. 13,20,000',
  },
  {
    id: 'nx500',
    name: 'Honda NX500',
    tagline: 'Adventure Sports',
    category: 'Adventure',
    description:
      'The NX500 is a lightweight adventure motorcycle designed for exploration. With its 471cc parallel-twin engine and comfortable ergonomics, it is equally at home on daily commutes and weekend adventures.',
    heroImage: '/bikes/NX500.webp',
    thumbnail: '/bikes/NX500.webp',
    gallery: ['/bikes/NX500.webp'],
    specs: [
      { label: 'Engine', value: '471cc, Liquid-cooled, Parallel-twin' },
      { label: 'Max Power', value: '47.5 HP @ 8600 rpm' },
      { label: 'Max Torque', value: '43.3 Nm @ 6500 rpm' },
      { label: 'Transmission', value: '6-speed' },
      { label: 'Kerb Weight', value: '196 kg' },
      { label: 'Fuel Capacity', value: '17.5 litres' },
    ],
    priceRange: 'Rs. 7,43,900',
  },
  {
    id: 'rebel-500',
    name: 'Honda Rebel 500',
    tagline: 'Cruiser',
    category: 'Cruiser',
    description:
      'The Rebel 500 is a modern cruiser with a low-slung silhouette and a torquey 471cc parallel-twin engine. Its relaxed riding position and bobber-inspired styling make every ride a statement.',
    heroImage: '/bikes/rebel500.avif',
    thumbnail: '/bikes/rebel500.avif',
    gallery: ['/bikes/rebel500.avif'],
    specs: [
      { label: 'Engine', value: '471cc, Liquid-cooled, Parallel-twin' },
      { label: 'Max Power', value: '45.9 HP @ 8600 rpm' },
      { label: 'Max Torque', value: '43.3 Nm @ 6500 rpm' },
      { label: 'Transmission', value: '6-speed' },
      { label: 'Kerb Weight', value: '191 kg' },
      { label: 'Fuel Capacity', value: '11.2 litres' },
    ],
    priceRange: 'Rs. 5,12,000',
  },
  {
    id: 'cb350',
    name: 'Honda CB350',
    tagline: 'Classic Modern',
    category: 'Classic',
    description:
      'The CB350 is a modern classic motorcycle that blends retro styling with modern engineering. Its air-cooled 348cc engine delivers smooth torque, while the timeless design turns heads everywhere.',
    heroImage: '/bikes/CB350.png',
    thumbnail: '/bikes/CB350.png',
    gallery: ['/bikes/CB350.png'],
    specs: [
      { label: 'Engine', value: '348cc, Air-cooled, 4-stroke' },
      { label: 'Max Power', value: '20.7 HP @ 5500 rpm' },
      { label: 'Max Torque', value: '30 Nm @ 3000 rpm' },
      { label: 'Transmission', value: '5-speed' },
      { label: 'Kerb Weight', value: '179 kg' },
      { label: 'Fuel Capacity', value: '12 litres' },
    ],
    priceRange: 'Rs. 1,97,900 - 1,99,900',
    onRoadPriceRange: 'Rs. 2,43,649 - 2,45,953',
    priceBreakdown: [
      {
        variant: 'CB 350 DLX',
        exShowroom: 197900,
        roadTax: 26150,
        regCharges: 935,
        insurance: 13782,
        accessories: 2883,
        extendedWarranty: 1999,
        onRoad: 243649,
      },
      {
        variant: 'CB 350 Chrome',
        exShowroom: 199900,
        roadTax: 26410,
        regCharges: 935,
        insurance: 13826,
        accessories: 2883,
        extendedWarranty: 1999,
        onRoad: 245953,
      },
    ],
  },
  {
    id: 'cb350rs',
    name: 'Honda CB350RS',
    tagline: 'Neo Sports Cafe',
    category: 'Classic Roadster',
    description:
      'The CB350RS blends classic motorcycle aesthetics with modern engineering. Its torquey engine, upright ergonomics, and retro-modern design make every ride an expression of style and substance.',
    heroImage: '/bikes/CB350RS.webp',
    thumbnail: '/bikes/CB350RS.webp',
    gallery: ['/bikes/CB350RS.webp'],
    specs: [
      { label: 'Engine', value: '348cc, Air-cooled, 4-stroke' },
      { label: 'Max Power', value: '20.7 HP @ 5500 rpm' },
      { label: 'Max Torque', value: '30 Nm @ 3000 rpm' },
      { label: 'Transmission', value: '5-speed' },
      { label: 'Kerb Weight', value: '179 kg' },
      { label: 'Fuel Capacity', value: '12 litres' },
    ],
    priceRange: 'Rs. 1,99,900 - 2,02,500',
    onRoadPriceRange: 'Rs. 2,45,924 - 2,48,923',
    priceBreakdown: [
      {
        variant: 'CB 350 RS STD',
        exShowroom: 199900,
        roadTax: 26410,
        regCharges: 935,
        insurance: 13826,
        accessories: 2854,
        extendedWarranty: 1999,
        onRoad: 245924,
      },
      {
        variant: 'CB 350 RS DLX',
        exShowroom: 202500,
        roadTax: 26750,
        regCharges: 935,
        insurance: 13885,
        accessories: 2854,
        extendedWarranty: 1999,
        onRoad: 248923,
      },
    ],
  },
  {
    id: 'hness-cb350',
    name: 'Honda Hness CB350',
    tagline: 'Modern Classic',
    category: 'Classic',
    description:
      'The Hness CB350 is a premium modern classic that captures the spirit of Honda heritage. With its refined 348cc engine, elegant styling, and comfortable ride, it is a tribute to timeless motorcycling.',
    heroImage: '/bikes/CB350-hness.png',
    thumbnail: '/bikes/CB350-hness.png',
    gallery: ['/bikes/CB350-hness.png'],
    specs: [
      { label: 'Engine', value: '348cc, Air-cooled, 4-stroke' },
      { label: 'Max Power', value: '21 HP @ 5500 rpm' },
      { label: 'Max Torque', value: '30 Nm @ 3000 rpm' },
      { label: 'Transmission', value: '5-speed' },
      { label: 'Kerb Weight', value: '181 kg' },
      { label: 'Fuel Capacity', value: '15 litres' },
    ],
    priceRange: 'Rs. 2,02,700 - 2,04,700',
    onRoadPriceRange: 'Rs. 2,50,603 - 2,52,917',
    priceBreakdown: [
      {
        variant: 'CB350C DLX',
        exShowroom: 202700,
        roadTax: 26780,
        regCharges: 935,
        insurance: 13889,
        accessories: 4300,
        extendedWarranty: 1999,
        onRoad: 250603,
      },
      {
        variant: 'CB350C DLX PRO SE',
        exShowroom: 204700,
        roadTax: 27050,
        regCharges: 935,
        insurance: 13933,
        accessories: 4300,
        extendedWarranty: 1999,
        onRoad: 252917,
      },
    ],
  },
  {
    id: 'nx200',
    name: 'Honda NX200',
    tagline: 'Adventure',
    category: 'Adventure',
    description:
      'The NX200 is an entry-level adventure motorcycle that makes exploration accessible. Its 184cc engine, lightweight chassis, and capable suspension make it perfect for city commutes and weekend trails.',
    heroImage: '/bikes/NX200.webp',
    thumbnail: '/bikes/NX200.webp',
    gallery: ['/bikes/NX200.webp'],
    specs: [
      { label: 'Engine', value: '184cc, Air-cooled, 4-stroke' },
      { label: 'Max Power', value: '16.7 HP @ 8500 rpm' },
      { label: 'Max Torque', value: '16.1 Nm @ 6000 rpm' },
      { label: 'Transmission', value: '5-speed' },
      { label: 'Kerb Weight', value: '147 kg' },
      { label: 'Fuel Capacity', value: '12 litres' },
    ],
    priceRange: 'Rs. 1,60,595',
    onRoadPriceRange: 'Rs. 2,00,472',
    priceBreakdown: [
      {
        variant: 'NX-200',
        exShowroom: 160595,
        roadTax: 21220,
        regCharges: 935,
        insurance: 12944,
        accessories: 3450,
        extendedWarranty: 1328,
        onRoad: 200472,
      },
    ],
  },
  {
    id: 'hornet-2.0',
    name: 'Honda Hornet 2.0',
    tagline: 'Street Fighter',
    category: 'Naked',
    description:
      'The Hornet 2.0 is a sharp, aggressive street motorcycle with a 184cc engine that delivers punchy performance. Its sporty ergonomics and bold design make it a standout in the city.',
    heroImage: '/bikes/Hornet2.0.webp',
    thumbnail: '/bikes/Hornet2.0.webp',
    gallery: ['/bikes/Hornet2.0.webp'],
    specs: [
      { label: 'Engine', value: '184cc, Air-cooled, 4-stroke' },
      { label: 'Max Power', value: '17.2 HP @ 8500 rpm' },
      { label: 'Max Torque', value: '16.1 Nm @ 6000 rpm' },
      { label: 'Transmission', value: '5-speed' },
      { label: 'Kerb Weight', value: '142 kg' },
      { label: 'Fuel Capacity', value: '12 litres' },
    ],
    priceRange: 'Rs. 1,49,600',
    onRoadPriceRange: 'Rs. 1,87,566',
    priceBreakdown: [
      {
        variant: 'Hornet 2.0',
        exShowroom: 149600,
        roadTax: 19770,
        regCharges: 935,
        insurance: 12697,
        accessories: 3450,
        extendedWarranty: 1114,
        onRoad: 187566,
      },
    ],
  },
];

export const getMotorcycleById = (id: string): Motorcycle | undefined => {
  return motorcycles.find((m) => m.id === id);
};