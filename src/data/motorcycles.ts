export interface MotorcycleSpec {
  label: string;
  value: string;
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
}

const u = (id: string, w: number) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D`;

const ph = (text: string) =>
  `https://placehold.co/1200x800/1a1a1a/ffffff?text=${encodeURIComponent(text)}`;

export const motorcycles: Motorcycle[] = [
  {
    id: 'cb300r',
    name: 'Honda CB300R',
    tagline: 'Neo Sports Cafe',
    category: 'Naked',
    description:
      'Lightweight, agile, and strikingly styled, the CB300R blends aggressive street presence with everyday rideability. Its compact form and responsive engine make it the perfect entry into premium motorcycling.',
    heroImage: u('photo-1640194170594-2dea2932a10a', 1920),
    thumbnail: u('photo-1640194170594-2dea2932a10a', 800),
    gallery: [
      u('photo-1640194170594-2dea2932a10a', 1200),
      ph('CB300R - Front View'),
      ph('CB300R - Detail'),
    ],
    specs: [
      { label: 'Engine', value: '286cc, Liquid-cooled, 4-stroke' },
      { label: 'Max Power', value: '31.1 HP @ 9000 rpm' },
      { label: 'Max Torque', value: '27.5 Nm @ 6500 rpm' },
      { label: 'Transmission', value: '6-speed' },
      { label: 'Kerb Weight', value: '146 kg' },
      { label: 'Fuel Capacity', value: '12 litres' },
    ],
    priceRange: 'Rs.2.40 - 2.77 Lakh',
  },
  {
    id: 'cb350rs',
    name: 'Honda CB350RS',
    tagline: 'Neo Sports Cafe',
    category: 'Classic Roadster',
    description:
      'The CB350RS blends classic motorcycle aesthetics with modern engineering. Its torquey engine, upright ergonomics, and retro-modern design make every ride an expression of style and substance.',
    heroImage: '/CB350-RS.png',
    thumbnail: '/CB350-RS.png',
    gallery: [
      '/CB350-RS.png',
      u('photo-1719938651759-a8d1a57f6c77', 1200),
      ph('CB350RS - Detail'),
    ],
    specs: [
      { label: 'Engine', value: '348cc, Air-cooled, 4-stroke' },
      { label: 'Max Power', value: '20.7 HP @ 5500 rpm' },
      { label: 'Max Torque', value: '30 Nm @ 3000 rpm' },
      { label: 'Transmission', value: '5-speed' },
      { label: 'Kerb Weight', value: '179 kg' },
      { label: 'Fuel Capacity', value: '12 litres' },
    ],
    priceRange: 'Rs.2.14 - 2.16 Lakh',
  },
  {
    id: 'cbr650r',
    name: 'Honda CBR650R',
    tagline: 'Full Sports Fairing',
    category: 'Sports',
    description:
      'Built for those who crave speed and precision. The CBR650R combines race-inspired aerodynamics with a potent inline-four engine, delivering an exhilarating ride every time you twist the throttle.',
    heroImage: u('photo-1722590398650-a5d226c3d904', 1920),
    thumbnail: u('photo-1722590398650-a5d226c3d904', 800),
    gallery: [
      u('photo-1722590398650-a5d226c3d904', 1200),
      ph('CBR650R - Front View'),
      ph('CBR650R - Detail'),
    ],
    specs: [
      { label: 'Engine', value: '649cc, Liquid-cooled, Inline-4' },
      { label: 'Max Power', value: '93.8 HP @ 12000 rpm' },
      { label: 'Max Torque', value: '63 Nm @ 9500 rpm' },
      { label: 'Transmission', value: '6-speed' },
      { label: 'Kerb Weight', value: '211 kg' },
      { label: 'Fuel Capacity', value: '15.4 litres' },
    ],
    priceRange: 'Rs.9.99 - 10.20 Lakh',
  },
  {
    id: 'cb1000r',
    name: 'Honda CB1000R',
    tagline: 'Neo Sports Cafe',
    category: 'Premium Naked',
    description:
      'The flagship of the Neo Sports Cafe lineup. A masterpiece of engineering and design, the CB1000R delivers superbike-level performance with unmistakable street presence and premium finishes.',
    heroImage: u('photo-1593536739061-7d47cb4e5672', 1920),
    thumbnail: u('photo-1593536739061-7d47cb4e5672', 800),
    gallery: [
      u('photo-1593536739061-7d47cb4e5672', 1200),
      ph('CB1000R - Front View'),
      ph('CB1000R - Detail'),
    ],
    specs: [
      { label: 'Engine', value: '998cc, Liquid-cooled, Inline-4' },
      { label: 'Max Power', value: '143 HP @ 10500 rpm' },
      { label: 'Max Torque', value: '104 Nm @ 8250 rpm' },
      { label: 'Transmission', value: '6-speed' },
      { label: 'Kerb Weight', value: '212 kg' },
      { label: 'Fuel Capacity', value: '14.5 litres' },
    ],
    priceRange: 'Rs.16.50 - 17.00 Lakh',
  },
  {
    id: 'africa-twin',
    name: 'Honda Africa Twin',
    tagline: 'Adventure Sports',
    category: 'Adventure',
    description:
      'Conquer every terrain with confidence. The Africa Twin is engineered for adventure, combining legendary off-road capability with long-distance touring comfort and cutting-edge technology.',
    heroImage: u('photo-1628798495451-31723c9acdec', 1920),
    thumbnail: u('photo-1628798495451-31723c9acdec', 800),
    gallery: [
      u('photo-1628798495451-31723c9acdec', 1200),
      ph('Africa Twin - Front View'),
      ph('Africa Twin - Detail'),
    ],
    specs: [
      { label: 'Engine', value: '1084cc, Liquid-cooled, Parallel-twin' },
      { label: 'Max Power', value: '101 HP @ 7500 rpm' },
      { label: 'Max Torque', value: '104 Nm @ 6250 rpm' },
      { label: 'Transmission', value: '6-speed DCT / Manual' },
      { label: 'Kerb Weight', value: '238 kg' },
      { label: 'Fuel Capacity', value: '24.2 litres' },
    ],
    priceRange: 'Rs.15.57 - 17.00 Lakh',
  },
  {
    id: 'gold-wing',
    name: 'Honda Gold Wing',
    tagline: 'Touring Luxury',
    category: 'Touring',
    description:
      'The ultimate touring machine. The Gold Wing redefines luxury on two wheels with its flat-six engine, premium audio, and unmatched comfort for cross-continental journeys.',
    heroImage: u('photo-1580894736003-7f5f057c9f38', 1920),
    thumbnail: u('photo-1580894736003-7f5f057c9f38', 800),
    gallery: [
      u('photo-1580894736003-7f5f057c9f38', 1200),
      ph('Gold Wing - Front View'),
      ph('Gold Wing - Detail'),
    ],
    specs: [
      { label: 'Engine', value: '1833cc, Liquid-cooled, Flat-6' },
      { label: 'Max Power', value: '126 HP @ 5500 rpm' },
      { label: 'Max Torque', value: '170 Nm @ 4500 rpm' },
      { label: 'Transmission', value: '7-speed DCT' },
      { label: 'Kerb Weight', value: '367 kg' },
      { label: 'Fuel Capacity', value: '21 litres' },
    ],
    priceRange: 'Rs.39.70 - 40.00 Lakh',
  },
];

export const getMotorcycleById = (id: string): Motorcycle | undefined => {
  return motorcycles.find((m) => m.id === id);
};