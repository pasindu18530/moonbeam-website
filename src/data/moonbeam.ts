export const WHATSAPP_BASE_URL = 'https://wa.me/94762276197';
export const WHATSAPP_INTL_DISPLAY = '+94 76 227 6197';
export const WHATSAPP_LOCAL_DISPLAY = '076 227 6197';

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello MOONBEAM! I would like to inquire about placing an order.';
  const encoded = encodeURIComponent(message?.trim() || defaultMsg);
  return `${WHATSAPP_BASE_URL}?text=${encoded}`;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'products', label: 'Products', href: '#products' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export interface ProductCategory {
  id: 'cakes-sweet' | 'savoury' | 'mirror-deco';
  title: string;
  tagline: string;
  description: string;
  items: string[];
  moreLabel?: string;
  whatsappPrompt: string;
  accentImage: string;
  accentAlt: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'cakes-sweet',
    title: 'Cakes & Sweet Treats',
    tagline: 'Signature Celebrations & Classics',
    description:
      'Delicious homemade cakes, brownies and sweet treats made with love and care for birthdays, weddings, gifting and everyday moments.',
    items: [
      'Birthday Cakes',
      'Butter Cake',
      'Swiss Roll',
      'Chocolate Cake',
      'Dates Cake',
      'Coconut Cake',
      'Ribbon Cake',
      'Wedding Rich Cake',
      'Love Cake',
      'Cupcakes',
      'Brownies',
      'Cookies',
    ],
    moreLabel: 'And More...',
    whatsappPrompt:
      'Hello MOONBEAM! I would like to order from your Cakes & Sweet Treats menu.',
    accentImage: '/images/products/birthday-cakes-collection.webp',
    accentAlt:
      'Collection of homemade MOONBEAM celebration cakes including floral buttercream, butterfly, and coastal themed cakes',
  },
  {
    id: 'savoury',
    title: 'Savoury Treats',
    tagline: 'Freshly Prepared Party & Tea-Time Favorites',
    description:
      'Enjoy our delicious homemade savoury selection, freshly prepared with care and love. Perfect for tea time, parties and every special occasion.',
    items: [
      'Fish Rolls',
      'Chicken Rolls',
      'Fish Cutlets',
      'Chicken Cutlets',
      'Fish Patties',
      'Chicken Patties',
      'Egg Patties',
      'Sandwiches',
    ],
    moreLabel: 'And More...',
    whatsappPrompt:
      'Hello MOONBEAM! I would like to inquire about ordering Savoury Treats.',
    accentImage: '/images/products/savoury-patties-box.webp',
    accentAlt: 'Box of golden freshly baked homemade patties prepared by MOONBEAM',
  },
  {
    id: 'mirror-deco',
    title: 'Mirror Deco Creations',
    tagline: 'Thoughtful Celebration Accents',
    description:
      'We also offer beautiful Mirror Deco creations to make your special moments even more memorable. Contact us on WhatsApp to discuss custom designs for your occasion.',
    items: [
      'Custom Mirror Deco Pieces',
      'Celebration & Gift Accents',
      'Bespoke Occasion Styling',
    ],
    whatsappPrompt:
      'Hello MOONBEAM! I would like to inquire about your Mirror Deco creations for a special occasion.',
    accentImage: '/images/gallery/wedding-cake-favor-boxes.webp',
    accentAlt:
      'Curated celebration packaging and presentation boxes by MOONBEAM',
  },
];

export interface CreationSlide {
  src: string;
  alt: string;
  caption: string;
}

export interface SpecialCreation {
  id: string;
  title: string;
  subtitle?: string;
  category: 'Cakes' | 'Brownies & Cookies' | 'Traditional' | 'Savoury';
  description: string;
  featured?: boolean;
  slides: [CreationSlide, CreationSlide];
  whatsappMessage: string;
}

export const SPECIAL_CREATIONS: SpecialCreation[] = [
  {
    id: 'birthday-cakes',
    title: 'Birthday Cakes',
    category: 'Cakes',
    featured: true,
    description:
      'Make every birthday extra special with our delicious homemade birthday cakes. Beautifully made with love, care and attention to detail, perfect for celebrating your special moments!',
    slides: [
      {
        src: '/images/products/birthday-cakes-collection.webp',
        alt: 'Four custom homemade birthday cakes by MOONBEAM featuring piped roses, butterflies, and coastal shell decorations',
        caption: 'Custom floral, butterfly & themed birthday cakes',
      },
      {
        src: '/images/gallery/birthday-cake-eighteen-floral.webp',
        alt: 'Pink frosted 18th birthday cake adorned with gold topper, delicate butterflies, and floral accents',
        caption: '18th celebration floral & butterfly layer cake',
      },
    ],
    whatsappMessage:
      'Hello MOONBEAM! I would like to inquire about ordering a custom Birthday Cake.',
  },
  {
    id: 'brownies',
    title: 'Brownies',
    subtitle: 'Delicious Homemade Brownies',
    category: 'Brownies & Cookies',
    featured: true,
    description:
      'Rich, fudgy and chocolatey brownies, freshly baked with love. Perfect for sharing, gifting and enjoying every special moment.',
    slides: [
      {
        src: '/images/products/brownies-assortment.webp',
        alt: 'Freshly baked fudgy chocolate brownies topped with strawberries, nuts, chocolate drizzle, and Happy Birthday chocolates',
        caption: 'Strawberry, cashew & chocolate-drizzled brownies',
      },
      {
        src: '/images/gallery/brownies-moonbeam-gift-boxes.webp',
        alt: 'MOONBEAM branded gift boxes filled with nut-topped brownies and custom Happy Birthday lettered brownie boxes',
        caption: 'MOONBEAM gift boxes & personalized brownie trays',
      },
    ],
    whatsappMessage:
      'Hello MOONBEAM! I would like to order your Delicious Homemade Brownies.',
  },
  {
    id: 'wedding-rich-cake',
    title: 'Traditional Sri Lankan Wedding Rich Cake',
    category: 'Traditional',
    featured: true,
    description:
      'A rich and delicious traditional Sri Lankan wedding cake, made with carefully selected fruits, nuts and spices. Perfect for weddings, celebrations and special occasions.',
    slides: [
      {
        src: '/images/products/wedding-rich-cake-trays.webp',
        alt: 'Traditional Sri Lankan wedding rich cake portions arranged on wooden trays: fruit-nut finish, almond-iced squares, and gold foil wrapped',
        caption: 'Rich fruit & spice squares and gold-wrapped portions',
      },
      {
        src: '/images/gallery/wedding-cake-favor-boxes.webp',
        alt: 'Personalized Sri Lankan wedding cake favor boxes with floral ribbon wraps, crimson satin boxes, and gold foil packs',
        caption: 'Personalized wedding cake favor & gift boxes',
      },
    ],
    whatsappMessage:
      'Hello MOONBEAM! I would like to inquire about Traditional Sri Lankan Wedding Rich Cake.',
  },
  {
    id: 'love-cake',
    title: 'Love Cake',
    category: 'Traditional',
    featured: true,
    description:
      'Deliciously rich and full of love! Our traditional Sri Lankan Love Cake is made with carefully selected ingredients and cashew nuts, creating a delightful treat for every special occasion.',
    slides: [
      {
        src: '/images/products/love-cake-tea-slice.webp',
        alt: 'Two thick golden slices of homemade Sri Lankan Love Cake studded with cashew nuts served on a porcelain plate',
        caption: 'Golden semolina & cashew Love Cake slices',
      },
      {
        src: '/images/gallery/love-cake-cashew-gold.webp',
        alt: 'Stacked squares of traditional Sri Lankan Love Cake garnished with roasted cashew nuts on a gold platter',
        caption: 'Cashew-topped Love Cake squares for special occasions',
      },
    ],
    whatsappMessage:
      'Hello MOONBEAM! I would like to order your Traditional Sri Lankan Love Cake.',
  },
  {
    id: 'dates-cake',
    title: 'Dates Cake',
    category: 'Cakes',
    description:
      'A deliciously moist and soft cake filled with the natural sweetness of dates. Perfectly baked with rich flavour, making every bite special!',
    slides: [
      {
        src: '/images/products/dates-cake-sliced.webp',
        alt: 'Sliced homemade Dates Cake topped with cashew halves showing its moist date-filled interior',
        caption: 'Moist sliced Dates Cake with roasted cashews',
      },
      {
        src: '/images/gallery/dates-cake-whole.webp',
        alt: 'Whole round golden-brown Dates Cake garnished with cashew nuts on a white ceramic platter',
        caption: 'Whole baked Dates Cake finished with cashews',
      },
    ],
    whatsappMessage:
      'Hello MOONBEAM! I would like to order a homemade Dates Cake.',
  },
  {
    id: 'classic-homemade-cakes',
    title: 'Classic Homemade Cakes',
    subtitle: 'Butter Cake, Chocolate Cake, Coffee Cake & Marble Cake',
    category: 'Cakes',
    description:
      'Enjoy our delicious collection of homemade cakes, including Butter Cake, Chocolate Cake, Coffee Cake and Marble Cake. Freshly baked with love, soft in texture and full of delightful flavours. Perfect for every occasion!',
    slides: [
      {
        src: '/images/products/homemade-cakes-baked.webp',
        alt: 'Four freshly baked golden square homemade sponge and butter cakes resting on parchment paper',
        caption: 'Freshly baked homemade butter cake trays',
      },
      {
        src: '/images/gallery/homemade-cakes-varieties.webp',
        alt: 'Assortment of MOONBEAM homemade cakes including butter cake, iced chocolate cake, fruit ribbon cake, and rainbow sponge',
        caption: 'Butter, Chocolate, Fruit & Celebration varieties',
      },
    ],
    whatsappMessage:
      'Hello MOONBEAM! I would like to order from your Classic Homemade Cakes collection (Butter, Chocolate, Coffee or Marble Cake).',
  },
  {
    id: 'special-treats',
    title: 'Special Treats',
    subtitle: 'Cupcakes, Swiss Rolls, Banana Cake & Yule Log Cake',
    category: 'Cakes',
    description:
      'Enjoy our delicious selection of special treats, including Cupcakes, Swiss Rolls, Banana Cake and Yule Log Cake. Freshly baked with love, bringing sweetness and happiness to every occasion!',
    slides: [
      {
        src: '/images/products/special-treats-cupcakes-banana.webp',
        alt: 'Swirled pastel rose cupcakes, woodland chocolate dessert cups, and caramel-chocolate topped banana cake',
        caption: 'Swirled cupcakes, woodland cups & banana cake',
      },
      {
        src: '/images/gallery/special-treats-swiss-roll-yule.webp',
        alt: 'Woodland-themed Yule Log cake with meringue mushrooms, green pandan Swiss roll, and floral chocolate Swiss roll',
        caption: 'Yule Log Cake & soft homemade Swiss Rolls',
      },
    ],
    whatsappMessage:
      'Hello MOONBEAM! I would like to order Special Treats (Cupcakes, Swiss Rolls, Banana Cake or Yule Log Cake).',
  },
  {
    id: 'pineapple-gateau',
    title: 'Pineapple Gateau',
    category: 'Cakes',
    description:
      'A delightful and refreshing pineapple gateau with soft, fluffy sponge, smooth cream and delicious pineapple flavour. Perfect for celebrations and special moments!',
    slides: [
      {
        src: '/images/products/pineapple-gateau-slice.webp',
        alt: 'Creamy Pineapple Gateau whole cake beside a close-up slice revealing fluffy sponge layers and diced pineapple cream filling',
        caption: 'Fluffy layered Pineapple Gateau & cross-section',
      },
      {
        src: '/images/gallery/pineapple-gateau-whole.webp',
        alt: 'Round Pineapple Gateau frosted with ruffled whipped cream and topped with fresh pineapple chunks and leaves',
        caption: 'Whole whipped-cream Pineapple Gateau',
      },
    ],
    whatsappMessage:
      'Hello MOONBEAM! I would like to order a Pineapple Gateau.',
  },
  {
    id: 'cutlets-patties',
    title: 'Homemade Cutlets & Patties',
    subtitle: 'Savoury Treats',
    category: 'Savoury',
    description:
      'Enjoy our delicious homemade Cutlets and Patties, freshly prepared with care and love. Perfect for tea time, parties and every special occasion!',
    slides: [
      {
        src: '/images/products/savoury-patties-box.webp',
        alt: 'Window gift box filled with golden-crisp homemade savoury patties',
        caption: 'Freshly prepared homemade Patties box',
      },
      {
        src: '/images/gallery/savoury-cutlets-box.webp',
        alt: 'Gift box of twelve golden crumbed homemade cutlets nestled neatly in paper liners',
        caption: 'Crisp golden homemade Cutlets pack',
      },
    ],
    whatsappMessage:
      'Hello MOONBEAM! I would like to order homemade Cutlets and Patties.',
  },
  {
    id: 'cookies',
    title: 'Freshly Baked Cookies',
    category: 'Brownies & Cookies',
    description:
      'Crunchy, delicious and freshly baked cookies, made with love using carefully selected ingredients. A perfect treat for every moment!',
    slides: [
      {
        src: '/images/products/cookies-decorated-plate.webp',
        alt: 'Platter of hand-iced Halloween themed orange cobweb and white mummy drizzle cookies',
        caption: 'Hand-decorated themed crunchy cookies platter',
      },
      {
        src: '/images/gallery/cookies-mummy-handcrafted.webp',
        alt: 'Close-up of a freshly baked handcrafted cookie decorated with white chocolate drizzle',
        caption: 'Handcrafted artisan decorated cookie',
      },
    ],
    whatsappMessage:
      'Hello MOONBEAM! I would like to order Freshly Baked Cookies.',
  },
];

export type GalleryFilter =
  | 'All'
  | 'Cakes'
  | 'Brownies & Cookies'
  | 'Traditional'
  | 'Savoury';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryFilter, 'All'>;
  whatsappMessage: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = SPECIAL_CREATIONS.flatMap((creation) => [
  {
    id: `${creation.id}-1`,
    src: creation.slides[0].src,
    alt: creation.slides[0].alt,
    title: `${creation.title} — ${creation.slides[0].caption}`,
    category: creation.category,
    whatsappMessage: creation.whatsappMessage,
  },
  {
    id: `${creation.id}-2`,
    src: creation.slides[1].src,
    alt: creation.slides[1].alt,
    title: `${creation.title} — ${creation.slides[1].caption}`,
    category: creation.category,
    whatsappMessage: creation.whatsappMessage,
  },
]);

export const ABOUT_CONTENT = {
  heading: 'About MOONBEAM',
  greeting: 'Welcome to MOONBEAM!',
  paragraphs: [
    'At MOONBEAM, we believe every special moment deserves something sweet. We prepare delicious homemade cakes, brownies and treats with love, care and quality ingredients.',
    'We also offer beautiful Mirror Deco creations to make your special moments even more memorable.',
    'Our passion is to bring happiness to your celebrations and make every bite memorable.',
  ],
  signature: 'MOONBEAM – Baked with Love!',
};

export interface ValuePillar {
  title: string;
  description: string;
  iconName: 'Heart' | 'Sparkles' | 'Award' | 'Utensils';
}

export const WHY_CHOOSE_ITEMS: ValuePillar[] = [
  {
    title: 'Quality Ingredients',
    description:
      'Every cake, brownie, cookie, and savoury bite is made using carefully selected ingredients for rich flavour and freshness.',
    iconName: 'Award',
  },
  {
    title: 'Creativity & Detail',
    description:
      'From custom birthday cakes and themed brownies to beautiful Mirror Deco creations, each piece is crafted with attention to detail.',
    iconName: 'Sparkles',
  },
  {
    title: 'Homemade with Love',
    description:
      'Freshly baked in small homemade batches with love and care—bringing genuine warmth and happiness to your celebrations.',
    iconName: 'Heart',
  },
  {
    title: 'Sweet & Savoury Variety',
    description:
      'Traditional Sri Lankan Wedding Rich Cake, Love Cake, Dates Cake, Swiss Rolls, Cupcakes, plus freshly prepared Rolls, Cutlets & Patties.',
    iconName: 'Utensils',
  },
];

export const DELIVERY_INFO = {
  heading: 'Delivery & Collection',
  location: 'Kelaniya, Sri Lanka',
  summary: 'Available around Kelaniya. Collection can also be arranged.',
  details: [
    {
      title: 'Delivery Around Kelaniya',
      body: 'MOONBEAM offers delivery around Kelaniya so your freshly baked cakes and treats arrive ready for your celebration.',
    },
    {
      title: 'Nearby Collection Point',
      body: 'Customers can also arrange to collect their orders from a nearby collection point at an agreed time.',
    },
    {
      title: 'Delivery Details & Charges',
      body: 'For delivery details, availability, and charges, please contact us directly via WhatsApp.',
    },
  ],
  closing: 'Thank you for choosing MOONBEAM! Baked with Love!',
};
