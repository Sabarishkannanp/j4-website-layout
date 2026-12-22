export type ProductCategory =
  | 'All'
  | 'Hoodies'
  | 'T-Shirts'
  | 'Shirts'
  | 'Polos'
  | 'Jackets'
  | 'Bottoms'
  | 'Accessories';

export type GarmentType = 'hoodie' | 'tshirt' | 'shirt' | 'polo' | 'jacket';

export interface ProductColorSwatch {
  name: string;
  hex: string;
  accentHex?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  garmentType: GarmentType;
  price: number;
  originalPrice?: number;
  fabric: string;
  gsmOrWeight: string;
  fit: string;
  description: string;
  image: string;
  imagePosition?: string;
  sizes: string[];
  colors: ProductColorSwatch[];
  frontDetail: string;
  backDetail: string;
  inStockStores: { city: string; store: string; status: 'In Stock' | 'Low Stock' }[];
  tag?: string;
  keywords: string[];
}

export interface CartItem {
  productId: string;
  name: string;
  category: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
  image: string;
  garmentType?: GarmentType;
  colorHex?: string;
  bundleId?: string;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discount: number;
  discountLabel: string | null;
  shipping: number;
  total: number;
}

export const FREE_SHIPPING_THRESHOLD = 999;
export const STANDARD_SHIPPING_FEE = 99;
export const BUNDLE_DISCOUNT_RATE = 0.1;

export function formatINR(amount: number): string {
  const rounded = Math.round(amount);
  return `₹${rounded.toLocaleString('en-IN')}`;
}

export function calculateBundlePricing(
  prices: number[],
  discountRate: number = BUNDLE_DISCOUNT_RATE
): { originalTotal: number; savings: number; bundlePrice: number } {
  const originalTotal = prices.reduce((sum, p) => sum + p, 0);
  const savings = Math.round(originalTotal * discountRate);
  return {
    originalTotal,
    savings,
    bundlePrice: Math.max(0, originalTotal - savings),
  };
}

export function calculateCartTotals(
  items: CartItem[],
  promoCode: string = ''
): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const normalizedCode = promoCode.trim().toUpperCase();

  let discount = 0;
  let discountLabel: string | null = null;

  if (subtotal > 0) {
    if (normalizedCode === 'ELITE300' && subtotal >= 1999) {
      discount = 300;
      discountLabel = 'ELITE300 (−₹300)';
    } else if (normalizedCode === 'LOOK10') {
      discount = Math.round(subtotal * 0.1);
      discountLabel = 'LOOK10 (10% off)';
    } else if (normalizedCode === 'FIRST15' && subtotal >= 1499) {
      discount = Math.round(subtotal * 0.15);
      discountLabel = 'FIRST15 (15% off)';
    }
  }

  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping =
    subtotal === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;

  return {
    itemCount,
    subtotal,
    discount,
    discountLabel,
    shipping,
    total: afterDiscount + shipping,
  };
}

export function filterProducts(
  products: ProductItem[],
  category: ProductCategory,
  searchQuery: string = ''
): ProductItem[] {
  const q = searchQuery.trim().toLowerCase();
  return products.filter((product) => {
    const matchesCategory = category === 'All' || product.category === category;
    if (!matchesCategory) return false;
    if (!q) return true;
    const haystack = [
      product.name,
      product.category,
      product.fabric,
      product.fit,
      product.description,
      ...product.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function computeRackCounts(
  products: ProductItem[],
  categories: ProductCategory[]
): Record<ProductCategory, number> {
  const counts = {} as Record<ProductCategory, number>;
  for (const cat of categories) {
    counts[cat] =
      cat === 'All'
        ? products.length
        : products.filter((p) => p.category === cat).length;
  }
  return counts;
}

export function validateNewsletterEmail(email: string): { valid: boolean; error: string | null } {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true, error: null };
}
