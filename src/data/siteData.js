// Central content store — keeps components presentational and data easy to update.

export const company = {
  name: 'Techno Max Enterprise',
  // Body-copy / running-text self-reference, as used across the About,
  // Products & Services and footer content.
  legalName: 'Technomax Enterprise',
  shortName: 'TME',
  tagline: 'Your Fire & Safety Advisor',
  phonePrimary: '+91 77779 66568',
  phoneSecondary: '+91 7567221212',
  email: 'technomaxenterprise2812@gmail.com',
  whatsappNumber: '917777966568',
  office: 'SHOP NO- 10, FIRST FLOOR, KRISHNADHAM SOCIETY, NR. UMA HOSPITAL, NIKOL ROAD, NARODA, AHMEDABAD',
  factory: 'G/142 VED INDUSTRIES PARK-2, B/H SHREENATH ESTATE BHUVALDI ROAD, KATHWADA, AHMEDABAD',
}

// href/type drives Header + Footer nav: 'route' uses react-router Link,
// 'hash' points at a section on the Home page (e.g. /#contact).
export const navLinks = [
  { label: 'Home', href: '/', type: 'route' },
  { label: 'About', href: '/about', type: 'route' },
  { label: 'Products & Services', href: '/products', type: 'route' },
  { label: 'Certifications', href: '/#certifications', type: 'hash' },
  { label: 'Contact', href: '/#contact', type: 'hash' },
]

export const hero = {
  eyebrow: 'Your Fire and Safety Advisor',
  headline: ['Making the place', 'around you '],
  headlineAccent: 'Safer.',
  paragraph:
    'Techno Max Enterprise is an Ahmedabad-based fire protection and safety company providing engineering, supply, installation and maintenance of fire alarm, hydrant, sprinkler, fire pump and suppression systems across Gujarat and India.',
  primaryCta: 'Get a Quote',
  secondaryCta: 'Explore Solutions',
  emergencyLabel: 'Emergency Line',
  backgroundImage:
    'https://images.unsplash.com/photo-1745448797901-2a4c9d9af1c1?auto=format&fit=crop&w=2000&q=80',
}

export const stats = [
  { value: '10+', label: 'Years of Expertise' },
  { value: '300+', label: 'Projects Delivered' },
  { value: '9', label: 'Solution Categories' },
  { value: '24/7', label: 'Service Support' },
]

export const whyTechnomax = {
  eyebrow: 'Why Technomax',
  headline: 'Fire safety, engineered without compromise.',
  paragraph:
    'A total solution partner committed to building long-term relationships through uncompromising quality, sincere teamwork, and customer-first service.',
}

export const whyCards = [
  {
    icon: 'ShieldCheck',
    title: 'Total Fire Protection',
    description: 'Engineering, supply and service — a complete one-stop solution for every safety requirement.',
  },
  {
    icon: 'Wrench',
    title: 'Design • Supply • Maintain',
    description: 'From system design and installation to AMC and on-site maintenance across India.',
  },
  {
    icon: 'Award',
    title: 'Compliance First',
    description: 'Systems engineered to NBC, NFPA, TAC, IS standards and local fire authority guidelines.',
  },
  {
    icon: 'Users',
    title: 'Trusted by Industry',
    description: 'A client base spanning every major sector — backed by long-term relationships and trust.',
  },
]

export const productsIntro = {
  eyebrow: 'Products & Services',
  headline: 'Complete fire protection systems, engineered for safety.',
  paragraph:
    'From fire alarm and hydrant systems to sprinklers, fire pumps, extinguishers and clean-agent suppression — engineered, supplied, installed and maintained end-to-end.',
  viewAll: 'View All',
}

export const products = [
  {
    number: '01',
    title: 'Addressable Fire Alarm Control Panel',
    description:
      'Comprehensive engineering, supply and installation of conventional and addressable fire alarms. Intelligent detection systems designed for early warning and rapid response.',
    image: '/images/products/fire-alarm-systems.webp',
    kind: 'photo',
  },
  {
    number: '02',
    title: 'Fire Pumps & Hose Reels',
    description:
      'Engineered fire hydrant systems, hose reel systems and sprinkler systems. A comprehensive range of pumps sized and specified for your building\u2019s exact demand.',
    image: '/images/products/fire-pumps-hose-reels.webp',
    kind: 'photo',
  },
  {
    number: '03',
    title: 'Sprinkler Systems',
    description:
      'Automatic sprinkler systems help save lives. Because fire sprinkler systems react so quickly, they can contain or extinguish a fire before the fire department arrives.',
    image: '/images/products/sprinkler-systems.webp',
    kind: 'photo',
  },
  {
    number: '04',
    title: 'Fire Extinguishers',
    description:
      'High-quality fire protection equipment is a necessity for any commercial building. We are authorised suppliers of ISI-marked extinguishers for every fire class.',
    image: '/images/products/fire-extinguishers.webp',
    kind: 'photo',
  },
  {
    number: '05',
    title: 'CO2 & Foam Systems',
    description:
      'Foam used in fire protection is an aggregate of air-filled bubbles formed from aqueous solutions, of lower density than the lightest flammable liquids it is designed to extinguish.',
    image: '/images/products/co2-foam-systems.webp',
    kind: 'photo',
  },
  {
    number: '06',
    title: 'Dry Powder & Water Mist Systems',
    description:
      'The Water Mist System forces water through micro-nozzles at very high pressure to create a fine mist with optimal drop-size distribution for rapid heat absorption.',
    image: '/images/products/dry-powder-water-mist.webp',
    kind: 'photo',
  },
]

export const chairman = {
  eyebrow: "Chairman's Message",
  headline: 'Safety today has a higher relevance — anywhere we live or work.',
  paragraph:
    'At Technomax Enterprise we strive and work hard for a safer environment for all our clients and customers — to make their workplace or home a "Safer place". In our drive for perfection and uncompromising quality, we are constantly looking forward to building long-term customer relationships. The commitment and sincerity of our team is a key factor of our success and reflects in every project we undertake.',
  name: 'Jaynam Shah',
  title: 'Chairman',
  image: '/images/chairman.webp',
}

export const ctaSection = {
  eyebrow: 'Talk to a Specialist',
  headline: 'Plan your fire safety system today.',
  paragraph:
    'Tell us about your project. Our engineers will get back to you within 24 hours with a tailored proposal.',
}

export const quoteForm = {
  eyebrow: 'Get in Touch',
  headline: 'Request a Quote',
  services: [
    'Fire Alarm Systems',
    'Fire Pumps & Hose Reels',
    'Sprinkler Systems',
    'Fire Extinguishers',
    'Hydrant System',
    'CO2 & Foam Systems',
    'Other',
  ],
}

export const footerLinks = {
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Products & Services', href: '/products' },
    { label: 'Certifications', href: '/#certifications' },
    { label: 'Contact', href: '/#contact' },
  ],
  solutions: [
    { label: 'Fire Alarm Systems', href: '/products/fire-alarm-systems' },
    { label: 'Fire Pumps & Hose Reels', href: '/products/fire-pumps-hose-reels' },
    { label: 'Sprinkler Systems', href: '/products/sprinkler-systems' },
    { label: 'Fire Extinguishers', href: '/products/fire-extinguishers' },
    { label: 'Hydrant System', href: '/products/hydrant-system' },
  ],
  description:
    'Your Fire and Safety Advisor. Making the place around you safer with engineering, supply and service of fire protection systems across India.',
  bottomTagline: 'Your Fire and Safety Advisor',
}

// ---------------------------------------------------------------------------
// ABOUT PAGE
// ---------------------------------------------------------------------------

export const aboutHero = {
  eyebrow: 'About Technomax Enterprise',
  headline: ['Your Fire and', 'Safety '],
  headlineAccent: 'Advisor.',
}

export const chairmanCard = {
  eyebrow: 'Chairman',
  name: 'Jaynam Shah',
  blurb: 'Leading the Technomax Enterprise team toward a safer tomorrow.',
  role: 'Chairman',
  based: 'Ahmedabad',
  image: chairman.image,
}

export const chairmanMessage2 = {
  eyebrow: "Chairman's Message",
  headline: 'Safety today has higher relevance — anywhere we live or work.',
  paragraphs: [
    'We, at Technomax Enterprise, strive and work hard for a safer environment for all our clients and customers to make their workplace or home a "Safer place".',
    'In our drive towards perfection and uncompromising quality we are constantly looking forward to building long-term customer relationships. The commitment and sincerity of our team is an integral factor of our success and reflects in every project we undertake. These values have seen us earn the trust of customers, suppliers and contractors. Eventually giving our customers\u2019 needs true satisfaction that gives us pride and joy.',
  ],
}

export const foundation = {
  eyebrow: 'Our Foundation',
  headline: 'What drives us forward.',
  cards: [
    {
      icon: 'Target',
      title: 'Mission',
      description:
        'To deliver total, uncompromising fire-protection solutions that safeguard lives, property and operations across India.',
    },
    {
      icon: 'Eye',
      title: 'Vision',
      description:
        'To be the most trusted fire-safety advisor — known for engineering excellence, sincerity, and service.',
      active: true,
    },
    {
      icon: 'HeartHandshake',
      title: 'Values',
      description:
        'Integrity, quality, customer-first thinking, and long-term relationships above short-term gains.',
    },
  ],
}

export const locationsSection = {
  eyebrow: 'Our Locations',
  headline: 'Office & manufacturing facility.',
  paragraph:
    'From design and project office in Naroda to a full manufacturing facility in Kathwada — we deliver end-to-end across Ahmedabad and beyond.',
  cards: [
    {
      icon: 'MapPin',
      label: 'Office',
      title: 'Naroda',
      address: company.office,
    },
    {
      icon: 'Factory',
      label: 'Factory',
      title: 'Kathwada',
      address: company.factory,
      active: true,
    },
  ],
}

// ---------------------------------------------------------------------------
// PRODUCTS & SERVICES PAGE
// ---------------------------------------------------------------------------

export const productsHero = {
  eyebrow: 'Products & Services',
  headline: 'A complete ',
  headlineAccent: 'arsenal.',
  paragraph:
    'Nine fully-engineered solution categories — designed, supplied, installed and maintained to the highest national and international standards.',
}

export const catalogueIntro = {
  eyebrow: 'All Solutions',
  headline: 'Browse the complete catalogue.',
}

export const solutions = [
  {
    number: '01',
    slug: 'fire-alarm-systems',
    title: 'Fire Alarm Systems',
    detailTitle: 'Conventional & Addressable Fire Alarm Systems',
    image: '/images/products/fire-alarm-systems.webp',
    description:
      'Technomax Enterprise provides fire safety equipment including the supply and installation of conventional and addressable fire alarms. In commercial buildings, fire alarms are not just necessary for their practical benefits, but are also a necessity by law. We supply, install and maintain high-quality fire alarm systems that fulfil all legal and contractual obligations.',
    keyComponents: [
      'Conventional & addressable panels',
      'Detection & alert devices',
      'Compliance with statutory norms',
      'AMC and maintenance contracts',
    ],
  },
  {
    number: '02',
    slug: 'fire-pumps-hose-reels',
    title: 'Fire Pumps & Hose Reels',
    detailTitle: 'Engineered Fire Pumps & Hose Reel Systems',
    image: '/images/products/fire-pumps-hose-reels.webp',
    description:
      'Technomax Enterprise designs, supplies and installs fire pumps and hose reel systems engineered to deliver the exact flow and pressure your building demands. Our pump sets are sized to precise hydraulic requirements and paired with hose reels for fast, effective first-response firefighting.',
    keyComponents: [
      'Electric & diesel pump sets',
      'Jockey pump & pressure control',
      'Hose reel drums and cabinets',
      'AMC and maintenance contracts',
    ],
  },
  {
    number: '03',
    slug: 'sprinkler-systems',
    title: 'Sprinkler Systems',
    detailTitle: 'Automatic Sprinkler Systems',
    image: '/images/products/sprinkler-systems.webp',
    description:
      'Automatic sprinkler systems help save lives. Because fire sprinkler systems react so quickly, they can contain or extinguish a fire before the fire department arrives. We design, supply and install sprinkler networks engineered to the highest national and international standards.',
    keyComponents: [
      'Wet & dry pipe sprinkler networks',
      'Sprinkler heads & control valves',
      'Zone-wise flow switches',
      'AMC and maintenance contracts',
    ],
  },
  {
    number: '04',
    slug: 'fire-extinguishers',
    title: 'Fire Extinguishers',
    detailTitle: 'ISI-Marked Fire Extinguishers',
    image: '/images/products/fire-extinguishers.webp',
    description:
      'High-quality fire protection equipment is a necessity for any commercial building. We are authorised suppliers of ISI-marked extinguishers for every fire class, backed by periodic refilling, inspection and statutory compliance support.',
    keyComponents: [
      'ABC, CO2 & foam extinguishers',
      'Class-specific fire ratings',
      'Periodic refilling & servicing',
      'AMC and maintenance contracts',
    ],
  },
  {
    number: '05',
    slug: 'co2-foam-systems',
    title: 'CO2 & Foam Systems',
    detailTitle: 'CO2 & Foam Suppression Systems',
    image: '/images/products/co2-foam-systems.webp',
    description:
      'Foam used in fire protection is an aggregate of air-filled bubbles formed from aqueous solutions, of lower density than the lightest flammable liquids it is designed to extinguish. We engineer CO2 and foam-based suppression systems for high-risk industrial and commercial applications.',
    keyComponents: [
      'CO2 flooding systems',
      'Foam concentrate & proportioning',
      'High / low expansion foam systems',
      'AMC and maintenance contracts',
    ],
  },
  {
    number: '06',
    slug: 'dry-powder-water-mist',
    title: 'Dry Powder & Water Mist',
    detailTitle: 'Dry Powder & Water Mist Systems',
    image: '/images/products/dry-powder-water-mist.webp',
    description:
      'The Water Mist System forces water through micro-nozzles at very high pressure to create a fine mist with optimal drop-size distribution for rapid heat absorption. Dry powder systems complement this with fast-acting suppression for flammable liquid and electrical risks.',
    keyComponents: [
      'High-pressure water mist nozzles',
      'Dry chemical powder systems',
      'Pump & pressure control skids',
      'AMC and maintenance contracts',
    ],
  },
  {
    number: '07',
    slug: 'deluge-kitchen-hood',
    title: 'Deluge & Kitchen Hood',
    detailTitle: 'Deluge & Kitchen Hood Suppression Systems',
    image: '/images/products/deluge-kitchen-hood.webp',
    description:
      'Deluge systems deliver a rapid, high-volume water discharge across an entire hazard area for high-risk zones, while our kitchen hood suppression systems protect commercial cooking lines from grease and flame-related fires — engineered, installed and serviced to code.',
    keyComponents: [
      'Deluge valves & open sprinkler networks',
      'Wet chemical kitchen suppression',
      'Automatic gas / fuel shut-off',
      'AMC and maintenance contracts',
    ],
  },
  {
    number: '08',
    slug: 'fm-200-gas-system',
    title: 'FM-200 Gas System',
    detailTitle: 'FM-200 Clean Agent Gas Suppression',
    image: '/images/products/fm-200-gas-system.webp',
    description:
      'FM-200 is a clean-agent gaseous suppression system designed for server rooms, data centres and electrical installations where water-based systems are unsuitable. It extinguishes fire quickly while leaving no residue, protecting sensitive equipment from damage.',
    keyComponents: [
      'FM-200 cylinder banks & piping',
      'Cross-zone smoke detection',
      'Automatic release & discharge control',
      'AMC and maintenance contracts',
    ],
  },
  {
    number: '09',
    slug: 'hydrant-system',
    title: 'Hydrant System',
    detailTitle: 'External & Internal Hydrant Systems',
    image: '/images/products/hydrant-system.webp',
    description:
      'A reliable hydrant network is the backbone of any fire-protection strategy. We design, supply and install internal and external hydrant systems — landing valves, hose houses and yard hydrants — engineered for fast access during an emergency.',
    keyComponents: [
      'Internal & external hydrant points',
      'Landing valves & hose houses',
      'Yard hydrant networks',
      'AMC and maintenance contracts',
    ],
  },
]
