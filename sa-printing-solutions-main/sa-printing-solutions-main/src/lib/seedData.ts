export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string; // category slug
  price: number;
  originalPrice: number;
  discount: number; // percentage
  images: string[];
  stock: number;
  featured: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  visible: boolean;
}

// Gallery items are references to products — no duplicate data
export interface GalleryItem {
  id: string;
  productId: string; // references Product.id — single source of truth
  showcaseNote?: string; // optional admin caption/note for the gallery card
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  code: string;
  discountValue: string; // e.g. '15% OFF', '₹100 OFF'
  type: 'festival' | 'corporate' | 'coupon';
  expiryDate: string; // ISO string
  bannerText: string;
  popupBanner: boolean;
  countdownTimer: boolean;
  enabled: boolean;
}

export interface Review {
  id: string;
  name: string;
  role?: string;
  rating: number; // 1-5
  comment: string;
  photo?: string;
  approved: boolean;
  createdAt: string;
}

export interface BusinessSettings {
  name: string;
  tagline: string;
  logo?: string;
  phone1: string;
  phone2: string;
  whatsapp: string;
  instagram: string;
  email: string;
  address: string;
  googleMapsIframe: string;
  businessHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
    ogImage: string;
  };
}

// --- SEED DATA ---

export const initialCategories: Category[] = [
  {
    id: 'cat-1',
    name: 'Custom T-Shirts',
    slug: 't-shirts',
    description: 'High-quality cotton and polyester t-shirts printed with your custom designs, logos, or quotes.',
  },
  {
    id: 'cat-2',
    name: 'Photo Mugs',
    slug: 'mugs',
    description: 'Premium ceramic mugs available in white, magic (color-changing), and inner-color styles.',
  },
  {
    id: 'cat-3',
    name: 'Photo Keychains',
    slug: 'keychains',
    description: 'Acrylic, metal, and wooden keychains personalized with your photos or business logos.',
  },
  {
    id: 'cat-4',
    name: 'Water Bottles',
    slug: 'bottles',
    description: 'Stainless steel and aluminum sports bottles customized for individuals, events, or corporate branding.',
  },
  {
    id: 'cat-5',
    name: 'Printed Caps',
    slug: 'caps',
    description: 'Premium baseball caps and snapbacks featuring embroidered or heat-transferred custom logos.',
  },
  {
    id: 'cat-6',
    name: 'Custom Plates',
    slug: 'plates',
    description: 'Beautifully printed decorative plates, perfect as personalized display items or custom awards.',
  },
  {
    id: 'cat-7',
    name: 'Corporate Gifts',
    slug: 'corporate',
    description: 'Custom corporate branding kits including diaries, pens, ID card tags, and customized tech accessories.',
  },
  {
    id: 'cat-8',
    name: 'Bulk Orders',
    slug: 'bulk',
    description: 'Volume printing services for schools, colleges, sports teams, and large events at wholesale rates.',
  },
];

export const initialProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Premium Cotton Custom T-Shirt',
    description: '100% bio-washed combed cotton, 180 GSM t-shirt. Soft, durable, and customized using high-definition DTF printing. Fits perfectly and retains print vibrance even after multiple washes.',
    category: 't-shirts',
    price: 349,
    originalPrice: 499,
    discount: 30,
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80',
    ],
    stock: 100,
    featured: true,
    bestSeller: true,
    newArrival: false,
    visible: true,
  },
  {
    id: 'prod-2',
    name: 'Personalized Ceramic Photo Mug',
    description: 'High-quality 325ml ceramic mug. Sublimation printed for rich colors that are microwave and dishwasher safe. Display your favorite photos or custom illustrations.',
    category: 'mugs',
    price: 199,
    originalPrice: 299,
    discount: 33,
    images: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1572119363156-e211467a5db5?w=800&auto=format&fit=crop&q=80',
    ],
    stock: 250,
    featured: true,
    bestSeller: false,
    newArrival: true,
    visible: true,
  },
  {
    id: 'prod-3',
    name: 'Magic Color Changing Mug',
    description: 'Pour hot liquid to reveal your hidden photo or message! Crafted from thermochromic ceramic. A perfect surprise gift for birthdays, anniversaries, and holidays.',
    category: 'mugs',
    price: 299,
    originalPrice: 449,
    discount: 33,
    images: [
      'https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?w=800&auto=format&fit=crop&q=80',
    ],
    stock: 150,
    featured: false,
    bestSeller: true,
    newArrival: false,
    visible: true,
  },
  {
    id: 'prod-4',
    name: 'Custom Acrylic Photo Keychain',
    description: 'Crystal-clear 4mm double-sided acrylic keychain. Laser-cut to shape. Lightweight, scratch-resistant, and fitted with a premium steel ring loop.',
    category: 'keychains',
    price: 99,
    originalPrice: 149,
    discount: 33,
    images: [
      'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=800&auto=format&fit=crop&q=80',
    ],
    stock: 500,
    featured: true,
    bestSeller: false,
    newArrival: true,
    visible: true,
  },
  {
    id: 'prod-5',
    name: 'Stainless Steel Insulated Bottle (750ml)',
    description: 'Double-walled vacuum insulated sports bottle. Keeps beverages hot for 12 hours or cold for 24 hours. Custom laser engraving or full-color sublimation print of your name or logo.',
    category: 'bottles',
    price: 549,
    originalPrice: 799,
    discount: 31,
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1604085792782-8d92f276d7d8?w=800&auto=format&fit=crop&q=80',
    ],
    stock: 80,
    featured: true,
    bestSeller: true,
    newArrival: false,
    visible: true,
  },
  {
    id: 'prod-6',
    name: 'Custom Embroidered Sports Cap',
    description: 'Structured 6-panel adjustable sports cap. Soft inner lining, breathable eyelets, and durable build. Personalized with premium-thread custom embroidery of initials, logos, or slogans.',
    category: 'caps',
    price: 249,
    originalPrice: 399,
    discount: 37,
    images: [
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&auto=format&fit=crop&q=80',
    ],
    stock: 120,
    featured: false,
    bestSeller: false,
    newArrival: true,
    visible: true,
  },
  {
    id: 'prod-7',
    name: 'Printed Ceramic Decorative Plate',
    description: 'Stunning 8-inch customized ceramic plate with display stand. Highly detailed color print of photos, portraits, or traditional artwork. A elegant showpiece for living rooms and office shelves.',
    category: 'plates',
    price: 399,
    originalPrice: 599,
    discount: 33,
    images: [
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&auto=format&fit=crop&q=80',
    ],
    stock: 60,
    featured: false,
    bestSeller: false,
    newArrival: false,
    visible: true,
  },
  {
    id: 'prod-8',
    name: 'Premium Corporate Gift Hamper',
    description: 'Executive corporate gift box containing a customized leather diary, metal pen, insulated cardholder, and customized coffee mug. Personalized with your company logo and employee name.',
    category: 'corporate',
    price: 999,
    originalPrice: 1499,
    discount: 33,
    images: [
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&auto=format&fit=crop&q=80',
    ],
    stock: 30,
    featured: true,
    bestSeller: true,
    newArrival: true,
    visible: true,
  },
];

// Gallery items now reference products by ID — no duplicate images or text
export const initialGallery: GalleryItem[] = [
  { id: 'gal-1', productId: 'prod-1', showcaseNote: 'Bulk t-shirt printing for Muddebihal College fest with high-quality DTF logo.' },
  { id: 'gal-2', productId: 'prod-2', showcaseNote: 'Beautifully printed white ceramic photo mugs created for anniversary gifts.' },
  { id: 'gal-3', productId: 'prod-4', showcaseNote: 'Engraved metal and wood keychains with business logo for marketing campaigns.' },
  { id: 'gal-4', productId: 'prod-5', showcaseNote: 'Insulated steel bottles printed for fitness clubs in Karnataka.' },
  { id: 'gal-5', productId: 'prod-6', showcaseNote: 'Black baseball caps customized with heat-transferred business typography.' },
  { id: 'gal-6', productId: 'prod-7', showcaseNote: 'High gloss sublimation print on a ceramic display plate.' },
];

export const initialOffers: Offer[] = [
  {
    id: 'off-1',
    title: 'Festive Season Grand Sale',
    description: 'Get an extra 15% discount on all personalized custom photo mugs and custom keychains.',
    code: 'FESTIVE15',
    discountValue: '15% OFF',
    type: 'festival',
    expiryDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString(), // 7 days from now
    bannerText: '✨ Festive Season Sale: Use FESTIVE15 for 15% off all Personalized Photo Mugs & Keychains! ✨',
    popupBanner: true,
    countdownTimer: true,
    enabled: true,
  },
  {
    id: 'off-2',
    title: 'Bulk Corporate Gifting Discount',
    description: 'Flat ₹1000 off on bulk orders above ₹10,000 for custom-designed corporate gifts and premium mugs.',
    code: 'CORP1000',
    discountValue: '₹1000 OFF',
    type: 'corporate',
    expiryDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(),
    bannerText: '💼 Corporate Gifting Sale: Flat ₹1000 OFF on orders above ₹10,000 using CORP1000!',
    popupBanner: false,
    countdownTimer: false,
    enabled: true,
  },
];

export const initialReviews: Review[] = [
  {
    id: 'rev-1',
    name: 'Ramesh Patil',
    role: 'Local Customer',
    rating: 5,
    comment: 'Ordered 20 custom t-shirts for our family reunion. The print quality is top-notch, colors are vibrant, and the fabric is extremely soft. Everyone loved it! Highly recommend SA Printing Solutions in Muddebihal.',
    approved: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
  },
  {
    id: 'rev-2',
    name: 'Aishwarya M.',
    role: 'College Student',
    rating: 5,
    comment: 'The thermochromic magic mug I ordered as a birthday gift for my best friend is just magical! The photo is crystal clear when hot water is poured. Thank you for the quick support on WhatsApp and swift delivery!',
    approved: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
  },
  {
    id: 'rev-3',
    name: 'Shankar Gowda',
    role: 'Business Owner',
    rating: 5,
    comment: 'Highly professional corporate gifting work. We ordered 100 keychains and custom bottles with our brand logo printed on them. Outstanding laser engraving finish, and their rate is very competitive. Will order again.',
    approved: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 20).toISOString(),
  },
];

export const initialSettings: BusinessSettings = {
  name: 'SA PRINTING SOLUTIONS',
  tagline: 'Print Your Memories in Style',
  logo: '',
  phone1: '9113263942',
  phone2: '9008438139',
  whatsapp: '9113263942', // primary WhatsApp number for leads
  instagram: 'sa_printing_solutions_mbl',
  email: 'saprintingsolutions.mbl@gmail.com',
  address: 'Basaveshwar Circle, Near Bus Stand, Muddebihal, Karnataka - 586212',
  googleMapsIframe: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.5794828135894!2d76.130635!3d16.335967!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc63557ffffffff%3A0x6a38e58c!2sMuddebihal%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1717171717171!5m2!1sen!2sin',
  businessHours: {
    weekdays: '09:30 AM - 08:30 PM',
    saturday: '09:30 AM - 08:30 PM',
    sunday: '10:00 AM - 02:00 PM',
  },
  seo: {
    metaTitle: 'SA Printing Solutions | Premium Custom Printing & Personalized Gifts in Muddebihal',
    metaDescription: 'Print your memories in style! We print high-quality custom T-Shirts, Photo Mugs, keychains, caps, plates, and water bottles. Bulk printing and corporate gifting options available. Based in Muddebihal, Karnataka.',
    keywords: ['custom printing', 'photo mugs', 'personalized gifts', 't-shirt printing', 'Muddebihal printing', 'keychain printing', 'corporate gifts karnataka', 'bulk t-shirt print'],
    ogImage: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1200&auto=format&fit=crop&q=80',
  },
};
