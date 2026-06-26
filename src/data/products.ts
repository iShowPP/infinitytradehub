export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  title: string;
  verified: boolean;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  shortDescription: string;
  description: string;
  images: string[];
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  features: string[];
  specs: { label: string; value: string }[];
  variants: {
    name: string;
    type: 'color' | 'size';
    options: string[];
  }[];
  reviews: Review[];
}

export const CATEGORIES = [
  'All Products',
  'Carry Goods',
  'Workspace Essentials',
  'Tech Accessories',
  'Travel Gear'
];

export const products: Product[] = [
  {
    id: 'orbit-wallet',
    name: 'Orbit Carbon Wallet',
    price: 95.00,
    originalPrice: 120.00,
    category: 'Carry Goods',
    shortDescription: 'Aerospace-grade carbon fiber tactical cardholder with integrated RFID blocking and a cash strap.',
    description: 'Forged from genuine 3K carbon fiber and premium CNC-machined aluminum, the Orbit Wallet is the ultimate minimalist cardholder. Featuring dual-plate RFID blocking technology to shield your cards from digital pickpockets, it expands to securely hold up to 12 cards while maintaining a profile thinner than a standard deck of cards. Its modular build features an integrated spring steel cash strap for notes.',
    images: [
      'https://images.unsplash.com/photo-1627124718515-47f9ff312750?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1588444839799-eb0c59ccfc11?w=800&auto=format&fit=crop&q=80'
    ],
    rating: 4.8,
    reviewsCount: 342,
    inStock: true,
    features: [
      'Holds 1 to 12 cards without stretching',
      'RFID-blocking wireless theft protection',
      'Heavy-duty spring steel cash strap',
      'Lifetime durability guarantee'
    ],
    specs: [
      { label: 'Material', value: '3K Carbon Fiber & 6061-T6 Aluminum' },
      { label: 'Weight', value: '45 grams' },
      { label: 'Dimensions', value: '86 x 54 x 6 mm' },
      { label: 'Capacity', value: '1-12 Cards + 5-10 Banknotes' }
    ],
    variants: [
      {
        name: 'Finish',
        type: 'color',
        options: ['Forged Carbon', 'Matte Black', 'Gunmetal Gray']
      }
    ],
    reviews: [
      {
        id: 'r1',
        userName: 'Oliver H.',
        rating: 5,
        date: '2026-05-12',
        title: 'Outstanding quality and weight',
        comment: 'I was hesitant to swap out my traditional leather wallet but this is a game-changer. Extemely light, looks amazing in forged carbon, and takes up no space in my front pocket. Highly recommend.',
        verified: true
      },
      {
        id: 'r2',
        userName: 'Sarah M.',
        rating: 4,
        date: '2026-05-01',
        title: 'Sleek but takes some getting used to',
        comment: 'The wallet looks great and the build is premium. Fanning out cards takes a bit of practice but now I do it effortlessly. Delivery to Manchester was next day!',
        verified: true
      }
    ]
  },
  {
    id: 'leather-folio',
    name: 'Nomad Leather Tech Folio',
    price: 145.00,
    category: 'Carry Goods',
    shortDescription: 'Full-grain eco-tanned leather organizer folio for tablets, notebooks, and digital accessories.',
    description: 'Designed for the modern professional, the Nomad Folio organizes your workplace necessities in a beautiful, tactile package. Wrapped in LWG-certified gold-rated full-grain leather, it opens flat to reveal an array of magnetic pockets, elastic loops, and a dedicated micro-fiber lined sleeve designed to fit up to an 11-inch iPad Pro or A5 notebook. Equipped with an exterior magnetic pocket and Japanese YKK Excella zippers.',
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1585807914835-c3c2f16ef06c?w=800&auto=format&fit=crop&q=80'
    ],
    rating: 4.9,
    reviewsCount: 128,
    inStock: true,
    features: [
      'Premium gold-rated LWG leather outer shell',
      'Sized specifically for A5 notebooks and 11” tablets',
      'Dedicated pockets for stylus, phone, cards, and cables',
      'YKK custom metal zipper closure'
    ],
    specs: [
      { label: 'Leather Type', value: 'Full-Grain Vegetable Tanned' },
      { label: 'Internal Lining', value: 'Recycled Micro-Felt & Twill' },
      { label: 'Compatibility', value: 'iPad Pro 11", iPad Air, A5 Notebooks' },
      { label: 'Weight', value: '310 grams' }
    ],
    variants: [
      {
        name: 'Color',
        type: 'color',
        options: ['Tan Leather', 'Obsidian Black', 'Forest Green']
      }
    ],
    reviews: [
      {
        id: 'r3',
        userName: 'Alexander D.',
        rating: 5,
        date: '2026-06-14',
        title: 'Perfect remote-working tool',
        comment: 'This folio fits my iPad, Apple Pencil, charger, cables, and notebook in one beautifully organized folder. The leather smell is genuine and the zippers are super smooth.',
        verified: true
      }
    ]
  },
  {
    id: 'merino-desk-pad',
    name: 'Merino Wool Felt Desk Pad',
    price: 65.00,
    originalPrice: 80.00,
    category: 'Workspace Essentials',
    shortDescription: '100% genuine merino wool felt workspace mat with a natural cork underlay and magnetic cord organizer.',
    description: 'Transform your desktop into a tactile, cozy haven. Crafted from premium 5mm-thick merino wool felt, this desk pad offers structural insulation for your keyboard, mouse, and wrists, protecting your desk surface from scratches. It is layered with a sustainable Portuguese cork base for anti-slip performance and includes an integrated magnetic rail to attach magnetic cable wraps.',
    images: [
      'https://images.unsplash.com/photo-1616440347437-b1c73416efc2?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1632292224971-0d45778bd364?w=800&auto=format&fit=crop&q=80'
    ],
    rating: 4.7,
    reviewsCount: 215,
    inStock: true,
    features: [
      '100% natural, biodegradable Merino wool felt',
      'Sustainable natural cork backing prevents slipping',
      'Embedded magnetic rail for modular cord organization',
      'Protects desk surfaces and dampens keyboard echoes'
    ],
    specs: [
      { label: 'Felt Thickness', value: '5mm Merino Wool' },
      { label: 'Cork Thickness', value: '2mm Portuguese Oak Cork' },
      { label: 'Dimensions', value: '800 x 300 mm (Medium) / 900 x 400 mm (Large)' },
      { label: 'Care', value: 'Spot clean only with damp cloth' }
    ],
    variants: [
      {
        name: 'Size',
        type: 'size',
        options: ['Medium (800x300mm)', 'Large (900x400mm)']
      },
      {
        name: 'Color',
        type: 'color',
        options: ['Heirloom Grey', 'Alabaster White', 'Charcoal Anthracite']
      }
    ],
    reviews: [
      {
        id: 'r4',
        userName: 'Matthew W.',
        rating: 5,
        date: '2026-06-20',
        title: 'Feels luxurious and grounds the setup',
        comment: 'Absolutely beautiful. Mouse glides smoothly, and my hands feel warm typing. The cork backing prevents it from moving around. Excellent craftsmanship.',
        verified: true
      }
    ]
  },
  {
    id: 'apex-suitcase',
    name: 'Apex Aluminum Carry-On',
    price: 395.00,
    category: 'Travel Gear',
    shortDescription: 'Indestructible anodized aluminum cabin luggage with 360° spinner wheels and dual TSA combination locks.',
    description: 'Precision engineered to last a lifetime of journeys. The Apex Cabin suitcase is constructed from premium-grade anodized aluminum-magnesium alloy shells, reinforced with riveted corners for heavy-duty protection. It features a zipperless frame, dual TSA-approved combination clasp locks, silent 360-degree Japanese Hinomoto ball-bearing wheels, and an infinitely adjustable telescopic handle.',
    images: [
      'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1581553680321-4fffae59fccd?w=800&auto=format&fit=crop&q=80'
    ],
    rating: 4.9,
    reviewsCount: 94,
    inStock: true,
    features: [
      'Anodized aluminum-magnesium shell with reinforced corners',
      'Zipperless locking system with dual TSA combination locks',
      'Japanese Hinomoto ultra-silent 360° spinner wheels',
      'Interior modular compression pads with organizer mesh'
    ],
    specs: [
      { label: 'Volume', value: '40 Liters (Cabin Approved)' },
      { label: 'Weight', value: '4.2 kg' },
      { label: 'Dimensions', value: '55 x 40 x 23 cm (incl. wheels)' },
      { label: 'Warranty', value: '10-Year Manufacturer Warranty' }
    ],
    variants: [
      {
        name: 'Finish',
        type: 'color',
        options: ['Silver Metallic', 'Stealth Black', 'Brushed Titanium']
      }
    ],
    reviews: [
      {
        id: 'r5',
        userName: 'Niels K.',
        rating: 5,
        date: '2026-04-18',
        title: 'Better than competitors at half the price',
        comment: 'This suitcase is incredibly solid. No squeaks, looks gorgeous, and rolls like butter. TSA locks snap shut with a very satisfying clink. Travel in style.',
        verified: true
      }
    ]
  },
  {
    id: 'mag-charger',
    name: 'MagLink 3-in-1 Charging Stand',
    price: 85.00,
    category: 'Tech Accessories',
    shortDescription: 'MagSafe-compatible multi-device magnetic charger for iPhone, Apple Watch, and AirPods.',
    description: 'Declutter your bedside or workspace with the MagLink 3-in-1 Charging Stand. Featuring a solid weighted sandblasted aluminum base, it provides up to 15W high-speed wireless charging to your MagSafe-compatible iPhone. The secondary magnetic mount floating alongside charges your Apple Watch, while the recessed base is optimized for AirPods wireless charging. Included is a 30W USB-C PD power adapter.',
    images: [
      'https://images.unsplash.com/photo-1622445262465-2481c4574875?w=800&auto=format&fit=crop&q=80'
    ],
    rating: 4.6,
    reviewsCount: 189,
    inStock: true,
    features: [
      'Fast 15W MagSafe charging for iPhone 12/13/14/15/16 models',
      'Integrated Apple Watch charging stand (supports fast charge)',
      '5W wireless charger pad base optimized for AirPods',
      'Solid non-slip CNC aluminum and silicone build'
    ],
    specs: [
      { label: 'Input', value: 'USB-C 9V/3A, 12V/2.5A' },
      { label: 'Output (Phone)', value: '15W / 10W / 7.5W / 5W' },
      { label: 'Output (Watch/Airpods)', value: '3W Watch / 5W AirPods' },
      { label: 'Box Contents', value: 'Stand, 30W Charger, 1.5m braided USB-C cable' }
    ],
    variants: [
      {
        name: 'Color',
        type: 'color',
        options: ['Satin Silver', 'Space Gray']
      }
    ],
    reviews: [
      {
        id: 'r6',
        userName: 'David T.',
        rating: 5,
        date: '2026-06-25',
        title: 'Solid build, charges fast',
        comment: 'Nice and heavy so it doesn\'t lift off the desk when removing the phone. It looks very premium, almost like an Apple-made accessory. Braided cable in the box is a nice touch.',
        verified: true
      }
    ]
  },
  {
    id: 'studio-headphones',
    name: 'Acoustic Studio ANC Headphones',
    price: 280.00,
    originalPrice: 320.00,
    category: 'Tech Accessories',
    shortDescription: 'High-fidelity hybrid active noise cancelling headphones with memory foam cushions and 45h battery.',
    description: 'Experience pure sonic isolation. The Acoustic Studio headphones combine custom-tuned 40mm beryllium-coated dynamic drivers with advanced hybrid Active Noise Cancellation (ANC) to deliver an immersive audio stage. Encased in lightweight sandblasted aluminum earcups with plush lambskin memory foam ear cushions, they offer all-day listening comfort. Features Bluetooth 5.3 aptX Adaptive and transparent listening mode.',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80'
    ],
    rating: 4.8,
    reviewsCount: 76,
    inStock: true,
    features: [
      'Hybrid active noise cancellation with 4 built-in microphones',
      '40mm beryllium dynamic drivers for high-fidelity audio',
      'Up to 45 hours of continuous playback with ANC off (35h on)',
      'Multipoint connectivity to swap between laptop and mobile'
    ],
    specs: [
      { label: 'Frequency Range', value: '10Hz - 40,000Hz (Hi-Res Audio)' },
      { label: 'Connectivity', value: 'Bluetooth 5.3, AAC, SBC, aptX Adaptive, 3.5mm Jack' },
      { label: 'Charging Time', value: '1.5 hours (10 mins charge = 5 hours play)' },
      { label: 'Weight', value: '255 grams' }
    ],
    variants: [
      {
        name: 'Color',
        type: 'color',
        options: ['Slate Black', 'Alabaster White', 'Midnight Blue']
      }
    ],
    reviews: [
      {
        id: 'r7',
        userName: 'James P.',
        rating: 5,
        date: '2026-05-30',
        title: 'Incredible sound clarity',
        comment: 'The soundstage on these is wider than any closed-back headphones I\'ve owned. The ANC block out airplane noise completely. Fast UK shipping took only 18 hours!',
        verified: true
      }
    ]
  },
  {
    id: 'commuter-backpack',
    name: 'Overland Commuter Backpack',
    price: 110.00,
    category: 'Carry Goods',
    shortDescription: 'Weatherproof 22L daily carry bag with protective suspended laptop pocket and layout organization.',
    description: 'A clean, modern silhouette that defies the elements. Engineered from 840D ballistic recycled Cordura nylon and reinforced with a waterproof polyurethane shell coating, the Overland Backpack keeps your laptop and daily essentials dry. Features a clam-shell opening layout, suspended padded laptop pocket (up to 16"), and discrete security pockets for travel documents.',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80'
    ],
    rating: 4.7,
    reviewsCount: 144,
    inStock: true,
    features: [
      '840D Ballistic Cordura nylon with matte waterproof coat',
      'Suspended laptop compartment fits up to 16" MacBook Pro',
      'Ergonomic EVA molded back panel and padded shoulder straps',
      'Luggage pass-through strap for seamless airport transits'
    ],
    specs: [
      { label: 'Volume', value: '22 Liters' },
      { label: 'Weight', value: '980 grams' },
      { label: 'Dimensions', value: '48 x 30 x 16 cm' },
      { label: 'Waterproofing', value: 'IPX4 Water-Resistant Zippers & Fabric' }
    ],
    variants: [
      {
        name: 'Color',
        type: 'color',
        options: ['Matte Black', 'Olive Drab', 'Heather Slate']
      }
    ],
    reviews: [
      {
        id: 'r8',
        userName: 'Fiona G.',
        rating: 4,
        date: '2026-06-05',
        title: 'Perfect size for everyday commute',
        comment: 'Very comfortable to wear even when loaded with my heavy gaming laptop. Water rolls right off during the London rain. A few more small mesh pockets would have been nice.',
        verified: true
      }
    ]
  },
  {
    id: 'minimalist-watch',
    name: 'Chronos Minimalist Watch',
    price: 185.00,
    originalPrice: 220.00,
    category: 'Tech Accessories',
    shortDescription: 'Precision quartz timepiece with a sapphire crystal lens and top-grain Italian leather strap.',
    description: 'Time stripped down to its essentials. The Chronos features a custom slimline 316L surgical-grade stainless steel case housing a precise Japanese Miyota quartz movement. Its clean, markerless dial is shielded by scratch-resistant domed sapphire crystal glass. Handcrafted with a quick-release premium Italian leather band.',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80'
    ],
    rating: 4.8,
    reviewsCount: 92,
    inStock: false,
    features: [
      'Scratch-resistant double-domed sapphire crystal dial cover',
      'Japanese Miyota 2-hand slim quartz movement',
      'Water resistant up to 5 ATM (50 meters)',
      'Genuine Italian calfskin leather strap with quick release'
    ],
    specs: [
      { label: 'Case Diameter', value: '38 mm' },
      { label: 'Case Thickness', value: '7.2 mm' },
      { label: 'Strap Width', value: '18 mm' },
      { label: 'Battery Life', value: 'Approx. 3 Years' }
    ],
    variants: [
      {
        name: 'Colorway',
        type: 'color',
        options: ['Silver / Black Leather', 'Rose Gold / Tan Leather', 'All Black Stealth']
      }
    ],
    reviews: [
      {
        id: 'r9',
        userName: 'Daniel B.',
        rating: 5,
        date: '2026-06-11',
        title: 'Stunning minimalist design',
        comment: 'Looks far more expensive than it is. Fits comfortably on smaller wrists. Extremely quiet tick, and the sapphire crystal hasn\'t scratched once in six months of daily use.',
        verified: true
      }
    ]
  }
];
