import type { ProductCategory, ProductItem } from '../utils/storeLogic';
import heroHoodieImg from '../assets/images/hero_mens_hoodie_split_1797845396933.jpg';
import catHoodieImg from '../assets/images/cat_mens_sweatshirt_hoodie_1797845392950.jpg';
import catTshirtImg from '../assets/images/cat_mens_tshirt_graphic_1797845394089.jpg';
import catShirtImg from '../assets/images/cat_mens_shirt_casual_1797845394016.jpg';
import bannerPartyImg from '../assets/images/banner_party_edit_mens_1797845395515.jpg';
import bannerPoloImg from '../assets/images/banner_polo_coastal_mens_1797845392823.jpg';

export const ASSETS = {
  heroHoodie: heroHoodieImg,
  catHoodie: catHoodieImg,
  catTshirt: catTshirtImg,
  catShirt: catShirtImg,
  bannerParty: bannerPartyImg,
  bannerPolo: bannerPoloImg,
} as const;

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headlineEmphasis: string;
  headlineRest: string;
  subtitle: string;
  priceBadge: string;
  ctaLabel: string;
  targetCategory: ProductCategory;
  targetSection: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface CategoryThumb {
  id: ProductCategory;
  label: string;
  image: string;
  alt: string;
  objectPosition?: string;
  accentBg: string;
}

export interface MoodEditCard {
  id: string;
  label: string;
  subtitle: string;
  category: ProductCategory;
  image: string;
  objectPosition?: string;
  startingPrice: number;
}

export interface LookPiece {
  productId: string;
  role: string;
  name: string;
  price: number;
  size: string;
  image: string;
  color: string;
}

export interface OutfitLook {
  id: string;
  title: string;
  tagline: string;
  modelImage: string;
  imagePosition?: string;
  moodColor: string;
  pieces: LookPiece[];
}

export interface DropCardItem {
  id: string;
  productId: string;
  titleTop: string;
  titleBottom: string;
  price: number;
  bgColor: string;
  image: string;
  imagePosition?: string;
  fabricNote: string;
}

export interface StyleReel {
  id: string;
  number: string;
  duration: string;
  fabric: string;
  title: string;
  location: string;
  description: string;
  image: string;
  objectPosition?: string;
  linkedProductId: string;
}

export const RACK_CATEGORIES: ProductCategory[] = [
  'All',
  'Hoodies',
  'T-Shirts',
  'Shirts',
  'Polos',
  'Jackets',
];

export const CATEGORY_THUMBS: CategoryThumb[] = [
  {
    id: 'Hoodies',
    label: 'Hoodies',
    image: ASSETS.catHoodie,
    alt: 'Men wearing forest green heavyweight hoodie',
    objectPosition: '50% 20%',
    accentBg: '#e8ebe6',
  },
  {
    id: 'T-Shirts',
    label: 'T-Shirts',
    image: ASSETS.catTshirt,
    alt: 'Men wearing crisp white ringer crew neck t-shirt',
    objectPosition: '50% 22%',
    accentBg: '#eceef0',
  },
  {
    id: 'Shirts',
    label: 'Shirts',
    image: ASSETS.catShirt,
    alt: 'Men wearing dark espresso button-down overshirt',
    objectPosition: '50% 20%',
    accentBg: '#ebe7e3',
  },
  {
    id: 'Polos',
    label: 'Polos',
    image: ASSETS.bannerPolo,
    alt: 'Men wearing colorblock coastal knit polo shirt',
    objectPosition: '62% 18%',
    accentBg: '#e6eff3',
  },
  {
    id: 'Jackets',
    label: 'Jackets',
    image: ASSETS.bannerParty,
    alt: 'Men wearing tailored brown overshirt jacket',
    objectPosition: '70% 18%',
    accentBg: '#e5e2de',
  },
  {
    id: 'Bottoms',
    label: 'Streetwear',
    image: ASSETS.heroHoodie,
    alt: 'Relaxed layered zip hoodie and tartan trousers',
    objectPosition: '50% 22%',
    accentBg: '#e6e4e1',
  },
  {
    id: 'Accessories',
    label: 'Full Looks',
    image: ASSETS.bannerPolo,
    alt: 'Complete curated menswear weekend look',
    objectPosition: '65% 32%',
    accentBg: '#eae8e2',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'winter-hoodies',
    eyebrow: 'NEW SEASON DROP',
    headlineEmphasis: 'WINTER',
    headlineRest: 'READY',
    subtitle: 'Heavyweight 420 GSM fleece hoodies & everyday layers.',
    priceBadge: '₹699 ONWARDS',
    ctaLabel: 'Shop Hoodies',
    targetCategory: 'Hoodies',
    targetSection: '#the-rack',
    image: ASSETS.heroHoodie,
    imageAlt: 'Man wearing dark espresso zip hoodie layered over white tee',
    objectPosition: '50% 18%',
  },
  {
    id: 'everyday-tees',
    eyebrow: 'STUDIO ESSENTIALS',
    headlineEmphasis: 'CRISP',
    headlineRest: 'T-SHIRTS',
    subtitle: 'Combed cotton crew necks, ringer trims & clean chest prints.',
    priceBadge: '₹499 ONWARDS',
    ctaLabel: 'Shop T-Shirts',
    targetCategory: 'T-Shirts',
    targetSection: '#the-rack',
    image: ASSETS.catTshirt,
    imageAlt: 'Man wearing tailored white ringer t-shirt',
    objectPosition: '50% 20%',
  },
  {
    id: 'smart-shirts',
    eyebrow: 'EVENING EDIT',
    headlineEmphasis: 'TAILORED',
    headlineRest: 'SHIRTS',
    subtitle: 'Structured twill overshirts & effortless button-downs.',
    priceBadge: '₹1,299 ONWARDS',
    ctaLabel: 'Shop Shirts',
    targetCategory: 'Shirts',
    targetSection: '#the-rack',
    image: ASSETS.bannerParty,
    imageAlt: 'Man wearing tailored brown overshirt inside concrete loft',
    objectPosition: '70% 18%',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'hoodie-forest-420',
    name: 'Forest Fleece Pullover Hoodie',
    category: 'Hoodies',
    garmentType: 'hoodie',
    price: 1699,
    originalPrice: 2299,
    fabric: 'Brushed Cotton Fleece',
    gsmOrWeight: '420 GSM',
    fit: 'Relaxed Fit',
    description:
      'Cut from dense combed cotton fleece with a double-lined hood, brushed interior, and structured rib cuffs built for everyday layering.',
    image: ASSETS.catHoodie,
    imagePosition: '50% 18%',
    sizes: ['36', '38', '40', '42', '44'],
    colors: [
      { name: 'Forest Green', hex: '#1d4732', accentHex: '#133122' },
      { name: 'Espresso Bark', hex: '#3d2f28', accentHex: '#281e19' },
      { name: 'Jet Charcoal', hex: '#222428', accentHex: '#151619' },
    ],
    frontDetail: 'Double-layer hood with tonal drawcords & deep kangaroo pocket.',
    backDetail: 'Clean unseamed fleece back panel with reinforced twin-needle yoke.',
    inStockStores: [
      { city: 'Bengaluru', store: 'Indiranagar 100ft Road', status: 'In Stock' },
      { city: 'Chennai', store: 'Nungambakkam High Road', status: 'In Stock' },
      { city: 'Mumbai', store: 'Linking Road Flagship', status: 'Low Stock' },
    ],
    tag: 'Bestseller',
    keywords: ['hoodie', 'sweatshirt', 'fleece', 'pullover', 'winter', 'green'],
  },
  {
    id: 'hoodie-espresso-zip',
    name: 'Espresso Heavy Zip Hoodie',
    category: 'Hoodies',
    garmentType: 'hoodie',
    price: 1899,
    originalPrice: 2499,
    fabric: 'Organic Loopback Fleece',
    gsmOrWeight: '400 GSM',
    fit: 'Boxy Drop Shoulder',
    description:
      'Our hero full-zip layer in warm espresso brown. Designed to sit cleanly over crisp white tees and tailored plaid or denim trousers.',
    image: ASSETS.heroHoodie,
    imagePosition: '50% 16%',
    sizes: ['36', '38', '40', '42', '44'],
    colors: [
      { name: 'Espresso', hex: '#3b2d26', accentHex: '#241b16' },
      { name: 'Slate Navy', hex: '#233042', accentHex: '#161f2b' },
      { name: 'Ash Stone', hex: '#b6b4ad', accentHex: '#8d8a82' },
    ],
    frontDetail: 'Brushed gunmetal two-way zipper with split welt pockets.',
    backDetail: 'Minimalist drop-shoulder back silhouette with wide hem rib.',
    inStockStores: [
      { city: 'Bengaluru', store: 'Indiranagar 100ft Road', status: 'In Stock' },
      { city: 'Hyderabad', store: 'Jubilee Hills Studio', status: 'In Stock' },
      { city: 'Delhi NCR', store: 'Select Citywalk', status: 'In Stock' },
    ],
    tag: 'Hero Drop',
    keywords: ['zip hoodie', 'hoodie', 'layer', 'brown', 'espresso', 'streetwear'],
  },
  {
    id: 'tee-ringer-navy',
    name: 'Navy Trim Ringer T-Shirt',
    category: 'T-Shirts',
    garmentType: 'tshirt',
    price: 699,
    originalPrice: 999,
    fabric: '100% Supima Cotton',
    gsmOrWeight: '220 GSM',
    fit: 'Tailored Regular',
    description:
      'Crisp white crew neck cut from breathable single-jersey cotton with contrast midnight navy collar binding and subtle chest crest.',
    image: ASSETS.catTshirt,
    imagePosition: '50% 20%',
    sizes: ['36', '38', '40', '42', '44'],
    colors: [
      { name: 'White / Navy', hex: '#f2f2ef', accentHex: '#1e2c4a' },
      { name: 'Chalk / Forest', hex: '#f1f0eb', accentHex: '#1e4231' },
      { name: 'Warm Sand', hex: '#d8cbb8', accentHex: '#4f4334' },
    ],
    frontDetail: 'Contrast ribbed ringer neckline with micro woven emblem.',
    backDetail: 'Straight-hem breathable back cut with locker loop stitching.',
    inStockStores: [
      { city: 'Bengaluru', store: 'Indiranagar 100ft Road', status: 'In Stock' },
      { city: 'Chennai', store: 'Nungambakkam High Road', status: 'In Stock' },
      { city: 'Mumbai', store: 'Linking Road Flagship', status: 'In Stock' },
    ],
    tag: '30% Off',
    keywords: ['t-shirt', 'tee', 'white tee', 'ringer', 'crew neck', 'cotton'],
  },
  {
    id: 'tee-heavy-boxy',
    name: 'Midnight Heavyweight Core Tee',
    category: 'T-Shirts',
    garmentType: 'tshirt',
    price: 599,
    originalPrice: 799,
    fabric: 'Compact Carded Cotton',
    gsmOrWeight: '260 GSM',
    fit: 'Oversized Fit',
    description:
      'Dense, non-sheer everyday t-shirt engineered with a thick mock-rib collar that holds shape wash after wash.',
    image: ASSETS.catTshirt,
    imagePosition: '50% 30%',
    sizes: ['36', '38', '40', '42', '44'],
    colors: [
      { name: 'Obsidian Black', hex: '#1c1d20', accentHex: '#33363d' },
      { name: 'Oxblood', hex: '#5d1f28', accentHex: '#3d1218' },
      { name: 'Steel Olive', hex: '#4f5a4a', accentHex: '#343d31' },
    ],
    frontDetail: 'Wide high-gauge rib collar and clean matte chest drape.',
    backDetail: 'Dropped back seam with crisp twin-stitch hem finish.',
    inStockStores: [
      { city: 'Chennai', store: 'Nungambakkam High Road', status: 'In Stock' },
      { city: 'Hyderabad', store: 'Jubilee Hills Studio', status: 'In Stock' },
    ],
    keywords: ['t-shirt', 'tee', 'heavyweight', 'oversized', 'plain', 'black'],
  },
  {
    id: 'shirt-espresso-twill',
    name: 'Charcoal Espresso Utility Shirt',
    category: 'Shirts',
    garmentType: 'shirt',
    price: 1499,
    originalPrice: 1999,
    fabric: 'Washed Cotton Twill',
    gsmOrWeight: '300 GSM',
    fit: 'Structured Straight',
    description:
      'Versatile button-down shirt jacket built with dual buttoned flap chest pockets so it wears equally well solo or open over a tee.',
    image: ASSETS.catShirt,
    imagePosition: '50% 18%',
    sizes: ['36', '38', '40', '42', '44'],
    colors: [
      { name: 'Charcoal Espresso', hex: '#34302d', accentHex: '#201d1b' },
      { name: 'Warm Khaki', hex: '#9e896f', accentHex: '#6c5d49' },
      { name: 'Deep Navy', hex: '#1f2b3d', accentHex: '#131b26' },
    ],
    frontDetail: 'Twin buttoned flap chest pockets & matte horn buttons.',
    backDetail: 'Structured shoulder yoke with centered box pleat for movement.',
    inStockStores: [
      { city: 'Bengaluru', store: 'Indiranagar 100ft Road', status: 'In Stock' },
      { city: 'Mumbai', store: 'Linking Road Flagship', status: 'In Stock' },
      { city: 'Delhi NCR', store: 'Select Citywalk', status: 'Low Stock' },
    ],
    tag: 'New',
    keywords: ['shirt', 'overshirt', 'button down', 'dress shirt', 'charcoal', 'smart'],
  },
  {
    id: 'shirt-oxford-party',
    name: 'Amber Suede Evening Overshirt',
    category: 'Shirts',
    garmentType: 'shirt',
    price: 2199,
    originalPrice: 2899,
    fabric: 'Brushed Cotton Mole',
    gsmOrWeight: '340 GSM',
    fit: 'Tailored Fit',
    description:
      'From our Party Edit: a refined cognac overshirt cut with sharp collar lines to pair with turtlenecks and dark wool trousers.',
    image: ASSETS.bannerParty,
    imagePosition: '70% 20%',
    sizes: ['38', '40', '42', '44'],
    colors: [
      { name: 'Cognac Brown', hex: '#6c4932', accentHex: '#483020' },
      { name: 'Anthracite', hex: '#2e3136', accentHex: '#1b1d20' },
    ],
    frontDetail: 'Concealed button placket with crisp twin mitered cuffs.',
    backDetail: 'Darted back panel creating a clean tailored V-taper.',
    inStockStores: [
      { city: 'Mumbai', store: 'Linking Road Flagship', status: 'In Stock' },
      { city: 'Bengaluru', store: 'Indiranagar 100ft Road', status: 'Low Stock' },
    ],
    tag: 'Party Edit',
    keywords: ['shirt', 'dress', 'evening', 'party', 'brown', 'overshirt', 'tailored'],
  },
  {
    id: 'polo-coastal-block',
    name: 'Colorblock Coastal Knit Polo',
    category: 'Polos',
    garmentType: 'polo',
    price: 1199,
    originalPrice: 1599,
    fabric: 'Mercerised Cotton Knit',
    gsmOrWeight: '240 GSM',
    fit: 'Athletic Slim',
    description:
      'Signature three-tone blocked polo in warm camel, crisp chalk white, and deep burgundy maroon for effortless daytime dressing.',
    image: ASSETS.bannerPolo,
    imagePosition: '62% 20%',
    sizes: ['36', '38', '40', '42', '44'],
    colors: [
      { name: 'Tan / Ivory / Maroon', hex: '#b68963', accentHex: '#511622' },
      { name: 'Navy / White / Olive', hex: '#22334c', accentHex: '#3f5038' },
    ],
    frontDetail: 'Open button placket with fine-tipped collar and contrast trim.',
    backDetail: 'Breathable pique knit back with reinforced side vents.',
    inStockStores: [
      { city: 'Chennai', store: 'Nungambakkam High Road', status: 'In Stock' },
      { city: 'Bengaluru', store: 'Indiranagar 100ft Road', status: 'In Stock' },
      { city: 'Hyderabad', store: 'Jubilee Hills Studio', status: 'In Stock' },
    ],
    tag: 'Starting ₹399',
    keywords: ['polo', 'knit polo', 'summer', 'colorblock', 'maroon', 't-shirt'],
  },
  {
    id: 'jacket-field-olive',
    name: 'Structured Studio Field Jacket',
    category: 'Jackets',
    garmentType: 'jacket',
    price: 2799,
    originalPrice: 3499,
    fabric: 'Waxed Cotton Canvas',
    gsmOrWeight: '380 GSM',
    fit: 'Relaxed Layering',
    description:
      'Weather-ready transitional jacket engineered with internal welt storage, matte snap closures, and crisp articulated sleeves.',
    image: ASSETS.bannerParty,
    imagePosition: '68% 16%',
    sizes: ['36', '38', '40', '42', '44'],
    colors: [
      { name: 'Moss Olive', hex: '#3e4a38', accentHex: '#252e21' },
      { name: 'Onyx Black', hex: '#1c1d21', accentHex: '#0f1012' },
    ],
    frontDetail: 'Snap-front storm flap with dual lower bellows pockets.',
    backDetail: 'Action-back shoulder pleats for unrestricted urban mobility.',
    inStockStores: [
      { city: 'Delhi NCR', store: 'Select Citywalk', status: 'In Stock' },
      { city: 'Mumbai', store: 'Linking Road Flagship', status: 'In Stock' },
    ],
    tag: 'Limited Run',
    keywords: ['jacket', 'coat', 'outerwear', 'winter', 'layer', 'olive'],
  },
  {
    id: 'hoodie-studio-grey',
    name: 'Varsity Fleece Half-Zip Hoodie',
    category: 'Hoodies',
    garmentType: 'hoodie',
    price: 1599,
    originalPrice: 2099,
    fabric: 'Ring-Spun Cotton Blend',
    gsmOrWeight: '390 GSM',
    fit: 'Relaxed Fit',
    description:
      'Clean architectural silhouette with a high quarter-zip stand collar, brushed inside comfort, and crisp tonal embroidery.',
    image: ASSETS.catHoodie,
    imagePosition: '50% 24%',
    sizes: ['36', '38', '40', '42'],
    colors: [
      { name: 'Heather Slate', hex: '#6c7075', accentHex: '#43464a' },
      { name: 'Burgundy Wine', hex: '#5c1c28', accentHex: '#3b1018' },
    ],
    frontDetail: 'Quarter-zip metal placket over structured fleece pouch.',
    backDetail: 'Clean tonal panel seam running vertically across center back.',
    inStockStores: [
      { city: 'Bengaluru', store: 'Indiranagar 100ft Road', status: 'In Stock' },
      { city: 'Chennai', store: 'Nungambakkam High Road', status: 'Low Stock' },
    ],
    keywords: ['hoodie', 'half zip', 'sweatshirt', 'fleece', 'varsity'],
  },
  {
    id: 'polo-minimal-slate',
    name: 'Textured Knit Everyday Polo',
    category: 'Polos',
    garmentType: 'polo',
    price: 999,
    originalPrice: 1299,
    fabric: 'Breathable Waffle Pique',
    gsmOrWeight: '210 GSM',
    fit: 'Regular Fit',
    description:
      'Lightweight waffle-textured polo designed to elevate weekday denim or weekend chinos without feeling formal.',
    image: ASSETS.bannerPolo,
    imagePosition: '60% 24%',
    sizes: ['36', '38', '40', '42', '44'],
    colors: [
      { name: 'Stone Ivory', hex: '#dedad0', accentHex: '#9d978c' },
      { name: 'Royal Navy', hex: '#1e2c44', accentHex: '#121a29' },
    ],
    frontDetail: 'Three-button pearlised placket & finely knitted cuff rib.',
    backDetail: 'Slightly dropped rear tennis hem for clean tucked or untucked wear.',
    inStockStores: [
      { city: 'Mumbai', store: 'Linking Road Flagship', status: 'In Stock' },
      { city: 'Hyderabad', store: 'Jubilee Hills Studio', status: 'In Stock' },
    ],
    keywords: ['polo', 'smart casual', 'shirt', 'waffle', 'summer'],
  },
];

export const SIX_MOODS: MoodEditCard[] = [
  {
    id: 'mood-hoodies',
    label: 'Heavyweight Hoodies',
    subtitle: '420 GSM Brushed Fleece',
    category: 'Hoodies',
    image: ASSETS.catHoodie,
    objectPosition: '50% 18%',
    startingPrice: 1499,
  },
  {
    id: 'mood-tees',
    label: 'Graphic & Core Tees',
    subtitle: 'Supima & Ringer Cuts',
    category: 'T-Shirts',
    image: ASSETS.catTshirt,
    objectPosition: '50% 20%',
    startingPrice: 499,
  },
  {
    id: 'mood-shirts',
    label: 'Twill Overshirts',
    subtitle: 'Structured Daily Layers',
    category: 'Shirts',
    image: ASSETS.catShirt,
    objectPosition: '50% 18%',
    startingPrice: 1299,
  },
  {
    id: 'mood-polos',
    label: 'Coastal Knit Polos',
    subtitle: 'Colorblock & Pique',
    category: 'Polos',
    image: ASSETS.bannerPolo,
    objectPosition: '62% 18%',
    startingPrice: 999,
  },
  {
    id: 'mood-evening',
    label: 'Evening Dress Edit',
    subtitle: 'Tailored Smart Silhouettes',
    category: 'Shirts',
    image: ASSETS.bannerParty,
    objectPosition: '70% 18%',
    startingPrice: 1999,
  },
  {
    id: 'mood-street',
    label: 'Weekend Streetwear',
    subtitle: 'Relaxed Zip Layers',
    category: 'Jackets',
    image: ASSETS.heroHoodie,
    objectPosition: '50% 16%',
    startingPrice: 1899,
  },
];

export const OUTFIT_LOOKS: OutfitLook[] = [
  {
    id: 'look-courtyard-zip',
    title: 'Courtyard Layer',
    tagline: 'Zip hoodie, white crew & relaxed checks',
    modelImage: ASSETS.heroHoodie,
    imagePosition: '50% 15%',
    moodColor: '#2c2521',
    pieces: [
      {
        productId: 'hoodie-espresso-zip',
        role: 'Outer Layer',
        name: 'Espresso Heavy Zip Hoodie',
        price: 1899,
        size: '40',
        image: ASSETS.heroHoodie,
        color: 'Espresso',
      },
      {
        productId: 'tee-ringer-navy',
        role: 'Base Tee',
        name: 'Navy Trim Ringer T-Shirt',
        price: 699,
        size: '40',
        image: ASSETS.catTshirt,
        color: 'White / Navy',
      },
      {
        productId: 'shirt-espresso-twill',
        role: 'Trouser Pairing',
        name: 'Tartan Pleated Smart Trousers',
        price: 1599,
        size: '32',
        image: ASSETS.heroHoodie,
        color: 'Dark Plaid',
      },
      {
        productId: 'jacket-field-olive',
        role: 'Footwear',
        name: 'Low-Top Chalk Leather Sneakers',
        price: 2299,
        size: 'UK 9',
        image: ASSETS.bannerPolo,
        color: 'Chalk White',
      },
    ],
  },
  {
    id: 'look-evening-concrete',
    title: 'Concrete Evening',
    tagline: 'Cognac overshirt over fine charcoal knit',
    modelImage: ASSETS.bannerParty,
    imagePosition: '70% 14%',
    moodColor: '#4c3525',
    pieces: [
      {
        productId: 'shirt-oxford-party',
        role: 'Statement Shirt',
        name: 'Amber Suede Evening Overshirt',
        price: 2199,
        size: '40',
        image: ASSETS.bannerParty,
        color: 'Cognac Brown',
      },
      {
        productId: 'tee-heavy-boxy',
        role: 'Inner Layer',
        name: 'Midnight Heavyweight Core Tee',
        price: 599,
        size: '40',
        image: ASSETS.catTshirt,
        color: 'Obsidian Black',
      },
      {
        productId: 'shirt-espresso-twill',
        role: 'Bottoms',
        name: 'Tailored Charcoal Wool Trousers',
        price: 1999,
        size: '32',
        image: ASSETS.catShirt,
        color: 'Charcoal',
      },
    ],
  },
  {
    id: 'look-studio-forest',
    title: 'Studio Fleece',
    tagline: 'Minimal forest hoodie & clean black denim',
    modelImage: ASSETS.catHoodie,
    imagePosition: '50% 16%',
    moodColor: '#1d4732',
    pieces: [
      {
        productId: 'hoodie-forest-420',
        role: 'Pullover',
        name: 'Forest Fleece Pullover Hoodie',
        price: 1699,
        size: '40',
        image: ASSETS.catHoodie,
        color: 'Forest Green',
      },
      {
        productId: 'tee-heavy-boxy',
        role: 'Under Tee',
        name: 'Midnight Heavyweight Core Tee',
        price: 599,
        size: '40',
        image: ASSETS.catTshirt,
        color: 'Obsidian Black',
      },
      {
        productId: 'jacket-field-olive',
        role: 'Jacket Option',
        name: 'Structured Studio Field Jacket',
        price: 2799,
        size: '40',
        image: ASSETS.bannerParty,
        color: 'Moss Olive',
      },
    ],
  },
  {
    id: 'look-coastal-weekend',
    title: 'Coastal Weekend',
    tagline: 'Blocked knit polo, white shorts & olive layer',
    modelImage: ASSETS.bannerPolo,
    imagePosition: '62% 16%',
    moodColor: '#511622',
    pieces: [
      {
        productId: 'polo-coastal-block',
        role: 'Top',
        name: 'Colorblock Coastal Knit Polo',
        price: 1199,
        size: '40',
        image: ASSETS.bannerPolo,
        color: 'Tan / Ivory / Maroon',
      },
      {
        productId: 'jacket-field-olive',
        role: 'Carry Layer',
        name: 'Structured Studio Field Jacket',
        price: 2799,
        size: '40',
        image: ASSETS.bannerParty,
        color: 'Moss Olive',
      },
      {
        productId: 'polo-minimal-slate',
        role: 'Spare Tee',
        name: 'Textured Knit Everyday Polo',
        price: 999,
        size: '40',
        image: ASSETS.bannerPolo,
        color: 'Stone Ivory',
      },
    ],
  },
  {
    id: 'look-off-duty-twill',
    title: 'Off-Duty Twill',
    tagline: 'Unbuttoned utility shirt over crisp ringer tee',
    modelImage: ASSETS.catShirt,
    imagePosition: '50% 16%',
    moodColor: '#34302d',
    pieces: [
      {
        productId: 'shirt-espresso-twill',
        role: 'Overshirt',
        name: 'Charcoal Espresso Utility Shirt',
        price: 1499,
        size: '40',
        image: ASSETS.catShirt,
        color: 'Charcoal Espresso',
      },
      {
        productId: 'tee-ringer-navy',
        role: 'Inner Tee',
        name: 'Navy Trim Ringer T-Shirt',
        price: 699,
        size: '40',
        image: ASSETS.catTshirt,
        color: 'White / Navy',
      },
      {
        productId: 'hoodie-studio-grey',
        role: 'Evening Switch',
        name: 'Varsity Fleece Half-Zip Hoodie',
        price: 1599,
        size: '40',
        image: ASSETS.catHoodie,
        color: 'Heather Slate',
      },
    ],
  },
];

export const DROP_CARDS: DropCardItem[] = [
  {
    id: 'drop-forest',
    productId: 'hoodie-forest-420',
    titleTop: 'FOREST',
    titleBottom: 'FLEECE',
    price: 1699,
    bgColor: '#1d4732',
    image: ASSETS.catHoodie,
    imagePosition: '50% 18%',
    fabricNote: '420 GSM Heavy Cotton',
  },
  {
    id: 'drop-ringer',
    productId: 'tee-ringer-navy',
    titleTop: 'RINGER',
    titleBottom: 'CORE',
    price: 699,
    bgColor: '#1e2c4a',
    image: ASSETS.catTshirt,
    imagePosition: '50% 20%',
    fabricNote: '220 GSM Supima Jersey',
  },
  {
    id: 'drop-twill',
    productId: 'shirt-espresso-twill',
    titleTop: 'TWILL',
    titleBottom: 'SHIRT',
    price: 1499,
    bgColor: '#3a302b',
    image: ASSETS.catShirt,
    imagePosition: '50% 18%',
    fabricNote: '300 GSM Washed Twill',
  },
  {
    id: 'drop-coastal',
    productId: 'polo-coastal-block',
    titleTop: 'COAST',
    titleBottom: 'POLO',
    price: 1199,
    bgColor: '#6b202c',
    image: ASSETS.bannerPolo,
    imagePosition: '62% 18%',
    fabricNote: 'Mercerised Knit Pique',
  },
];

export const STYLE_REELS: StyleReel[] = [
  {
    id: 'reel-1',
    number: '01',
    duration: '0:24',
    fabric: '420 GSM FLEECE',
    title: 'Inside the Forest Hoodie',
    location: 'Bengaluru Studio',
    description: 'How our brushed heavyweight fleece drapes cleanly across dropped shoulders.',
    image: ASSETS.catHoodie,
    objectPosition: '50% 18%',
    linkedProductId: 'hoodie-forest-420',
  },
  {
    id: 'reel-2',
    number: '02',
    duration: '0:19',
    fabric: '220 GSM SUPIMA',
    title: 'Everyday White Ringer Cut',
    location: 'Indiranagar Rooftop',
    description: 'Styling one crisp white crew neck three different ways from AM to PM.',
    image: ASSETS.catTshirt,
    objectPosition: '50% 20%',
    linkedProductId: 'tee-ringer-navy',
  },
  {
    id: 'reel-3',
    number: '03',
    duration: '0:31',
    fabric: '340 GSM BRUSHED TWILL',
    title: 'Winter Layers in Motion',
    location: 'Concrete Courtyard, Mumbai',
    description: 'Pairing our hero espresso zip hoodie over sharp tailored trousers.',
    image: ASSETS.heroHoodie,
    objectPosition: '50% 16%',
    linkedProductId: 'hoodie-espresso-zip',
  },
  {
    id: 'reel-4',
    number: '04',
    duration: '0:27',
    fabric: 'MERCERISED KNIT',
    title: 'Golden Hour Coastal Polo',
    location: 'ECR Promenade, Chennai',
    description: 'Three-tone colorblocking engineered to breathe in coastal humidity.',
    image: ASSETS.bannerPolo,
    objectPosition: '62% 18%',
    linkedProductId: 'polo-coastal-block',
  },
  {
    id: 'reel-5',
    number: '05',
    duration: '0:22',
    fabric: 'STRUCTURED OVERSHIRT',
    title: 'The Party Edit Silhouette',
    location: 'Kala Ghoda Loft',
    description: 'Architectural tailoring crafted for effortless evening layering.',
    image: ASSETS.bannerParty,
    objectPosition: '70% 18%',
    linkedProductId: 'shirt-oxford-party',
  },
];

export const EXPLORE_CATEGORIES: {
  id: string;
  label: string;
  category: ProductCategory;
  image: string;
  objectPosition?: string;
}[] = [
  {
    id: 'exp-hoodies',
    label: 'HOODIES',
    category: 'Hoodies',
    image: ASSETS.catHoodie,
    objectPosition: '50% 18%',
  },
  {
    id: 'exp-jackets',
    label: 'JACKETS',
    category: 'Jackets',
    image: ASSETS.heroHoodie,
    objectPosition: '50% 16%',
  },
  {
    id: 'exp-tshirts',
    label: 'T-SHIRTS',
    category: 'T-Shirts',
    image: ASSETS.catTshirt,
    objectPosition: '50% 20%',
  },
  {
    id: 'exp-shirts',
    label: 'SHIRTS',
    category: 'Shirts',
    image: ASSETS.catShirt,
    objectPosition: '50% 18%',
  },
  {
    id: 'exp-polos',
    label: 'POLOS',
    category: 'Polos',
    image: ASSETS.bannerPolo,
    objectPosition: '62% 18%',
  },
];

export const STORE_LOCATIONS = [
  {
    city: 'Bengaluru',
    name: 'Indiranagar Flagship',
    address: '748, 100 Feet Road, HAL 2nd Stage, Bengaluru 560038',
    hours: '10:30 AM – 9:30 PM',
    phone: '+91 80 4123 9012',
  },
  {
    city: 'Chennai',
    name: 'Nungambakkam Studio',
    address: '14 Khader Nawaz Khan Road, Nungambakkam, Chennai 600006',
    hours: '11:00 AM – 9:00 PM',
    phone: '+91 44 2833 4410',
  },
  {
    city: 'Mumbai',
    name: 'Linking Road House',
    address: '302 Linking Road, Bandra West, Mumbai 400050',
    hours: '11:00 AM – 10:00 PM',
    phone: '+91 22 2640 7788',
  },
  {
    city: 'Hyderabad',
    name: 'Jubilee Hills Atelier',
    address: 'Road No. 36, Jubilee Hills, Hyderabad 500033',
    hours: '10:30 AM – 9:30 PM',
    phone: '+91 40 2355 8890',
  },
];
