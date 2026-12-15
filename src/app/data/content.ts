const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const BRAND = {
  name: 'Maré',
  tagline: 'Beach Café',
};

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Menu', path: '/menu' },
  { label: 'About', path: '/about' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

export const HERO = {
  background: u('photo-1507525428034-b723cf961d3e', 1920),
  lineOne: 'Coffee,\nsalt air &',
  lineTwo: 'slow mornings',
  services: [
    'Oceanfront seating',
    'Fresh coastal menu',
    'Sunrise espresso',
    'Sunset cocktails',
  ],
};

export const ABOUT = {
  eyebrow: 'Our story by the tide',
  title: 'A beach café built for barefoot mornings and long golden hours',
  text: 'Maré sits where the boardwalk meets the sand. We roast bright, serve cold presses, and plate coastal plates meant to be shared under open sky — no rush, just the rhythm of the waves.',
  image: u('photo-1554118811-1e0d58224f24', 900),
  cta: 'More about us',
};

export const SERVICES = [
  {
    title: 'Sunrise Espresso',
    description:
      'Single-origin shots and silky flat whites poured as the first light hits the shoreline.',
    image: u('photo-1495474472287-4d71bcdd2085', 900),
  },
  {
    title: 'Coastal Kitchen',
    description:
      'Light plates, grilled catch, and garden greens sourced from nearby markets each morning.',
    image: u('photo-1414235077428-338989a2e8c0', 900),
  },
  {
    title: 'Sunset Terrace',
    description:
      'Chilled spritzes, soft playlists, and ocean views that stretch past the last pink clouds.',
    image: u('photo-1519046904884-53103b34b206', 900),
  },
];

export const CATEGORIES = [
  {
    number: '01',
    title: 'Espresso Bar',
    image: u('photo-1509042239860-f550ce710b93', 800),
  },
  {
    number: '02',
    title: 'Brunch Plates',
    image: u('photo-1525351484163-7529414344d8', 800),
  },
  {
    number: '03',
    title: 'Cold Brews',
    image: u('photo-1517701604599-bb29b565090c', 800),
  },
  {
    number: '04',
    title: 'Ocean Snacks',
    image: u('photo-1565299624946-b28f40a0ae38', 800),
  },
];

export const PRODUCTS = [
  {
    name: 'Sea Salt Latte',
    price: '$5.50',
    rating: 4.5,
    image: u('photo-1572442388796-11668a67e53d', 600),
  },
  {
    name: 'Coconut Cold Brew',
    price: '$5.00',
    rating: 4.5,
    image: u('photo-1461023058943-07fcbe16d735', 600),
  },
  {
    name: 'Avocado Toast',
    price: '$12.00',
    rating: 5,
    image: u('photo-1525351484163-7529414344d8', 600),
  },
  {
    name: 'Sunrise Bowl',
    price: '$14.00',
    rating: 4.5,
    image: u('photo-1512621776951-a57141f2eefd', 600),
  },
  {
    name: 'Berry Smoothie',
    price: '$7.50',
    rating: 4,
    image: u('photo-1505252585461-04db1eb84625', 600),
  },
  {
    name: 'Butter Croissant',
    price: '$4.00',
    rating: 4.5,
    image: u('photo-1509440159596-0249088772ff', 600),
  },
];

export const SIGNATURE = {
  eyebrow: 'Open daily from sunrise',
  title: 'Taste the Tide',
  image: u('photo-1473116763249-2faaef81ccda', 1600),
  // Romantic calm beach film (Ken Burns motion on shoreline stills)
  film: [
    {
      image: u('photo-1507525428034-b723cf961d3e', 1600),
      caption: 'Golden shore · soft tide',
    },
    {
      image: u('photo-1519046904884-53103b34b206', 1600),
      caption: 'Terrace light · open sky',
    },
    {
      image: u('photo-1473116763249-2faaef81ccda', 1600),
      caption: 'Barefoot path · sea breeze',
    },
    {
      image: u('photo-1502680390469-be75c86b636f', 1600),
      caption: 'Morning surf · quiet cups',
    },
    {
      image: u('photo-1533777857889-4be7c70b33f7', 1600),
      caption: 'Evening glow · linger longer',
    },
  ],
};

export const PORTFOLIO = {
  eyebrow: 'Life at Maré',
  title: 'Moments from the sand, the terrace, and the evening glow',
  cases: [
    {
      title: 'Morning Surf Club',
      tags: ['Coffee', 'Sunrise'],
      image: u('photo-1502680390469-be75c86b636f', 800),
    },
    {
      title: 'Terrace Brunch',
      tags: ['Kitchen', 'Friends'],
      image: u('photo-1559339352-11d035aa65de', 800),
    },
    {
      title: 'Golden Hour Pour',
      tags: ['Espresso', 'Light'],
      image: u('photo-1498804103079-a6351b050096', 800),
    },
    {
      title: 'Night on the Deck',
      tags: ['Sunset', 'Music'],
      image: u('photo-1533777857889-4be7c70b33f7', 800),
    },
  ],
  moreCases: [
    {
      title: 'Barefoot Boardwalk',
      tags: ['Beach', 'Walk'],
      image: u('photo-1507525428034-b723cf961d3e', 800),
    },
    {
      title: 'Shade & Spritz',
      tags: ['Terrace', 'Drinks'],
      image: u('photo-1519046904884-53103b34b206', 800),
    },
    {
      title: 'Kitchen Pass',
      tags: ['Brunch', 'Plates'],
      image: u('photo-1414235077428-338989a2e8c0', 800),
    },
    {
      title: 'Tide Line Light',
      tags: ['Ocean', 'Evening'],
      image: u('photo-1473116763249-2faaef81ccda', 800),
    },
    {
      title: 'Counter Ritual',
      tags: ['Espresso', 'Bar'],
      image: u('photo-1495474472287-4d71bcdd2085', 800),
    },
    {
      title: 'Shared Tables',
      tags: ['Guests', 'Cafe'],
      image: u('photo-1554118811-1e0d58224f24', 800),
    },
  ],
};

export const CONTACT_MAIL = {
  email: 'hello@marecafe.com',
  subject: 'Hello from Maré Beach Café',
};

export const TESTIMONIALS = {
  eyebrow: 'From first sip to last tide',
  title: 'What Guests Say',
  image: u('photo-1511920170033-f8396924c348', 700),
  items: [
    {
      quote:
        'The sea salt latte tastes like vacation. We come every weekend after our morning swim.',
      name: 'Elena Ruiz',
      role: 'Regular guest',
      avatar: u('photo-1494790108377-be9c29b29330', 200),
    },
    {
      quote:
        'Barefoot seats, soft music, and the best avocado toast on this stretch of coast.',
      name: 'Marcus Chen',
      role: 'Local surfer',
      avatar: u('photo-1507003211169-0a1dd7228f2d', 200),
    },
    {
      quote:
        'Sunset spritzes on the terrace feel like a private holiday — service is warm and unhurried.',
      name: 'Sofia Anders',
      role: 'Weekend traveler',
      avatar: u('photo-1438761681033-6461ffad8d80', 200),
    },
    {
      quote:
        'They remember our orders and always save a shaded table when the afternoon heat rolls in.',
      name: 'Jonah Blake',
      role: 'Neighborhood regular',
      avatar: u('photo-1472099645785-5658abf4ff4e', 200),
    },
  ],
};

export const FOOTER = {
  background: u('photo-1507525428034-b723cf961d3e', 1600),
  manifesto:
    'Maré is a beach café for slow days — espresso by the tide, plates under open sky, and evenings that linger until the lights come on along the shore.',
  address: '18 Shoreline Walk,\nPacific Cove, CA 90210',
  phone: '+1 310 555 0188',
  email: 'hello@marecafe.com',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'TikTok', href: 'https://tiktok.com' },
    { label: 'Facebook', href: 'https://facebook.com' },
    { label: 'Maps', href: 'https://maps.google.com' },
  ],
  copyright: '© 2026 Maré Beach Café',
  hours: 'Open daily 7:00 – 21:00',
};
