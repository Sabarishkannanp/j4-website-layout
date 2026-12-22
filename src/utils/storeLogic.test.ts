import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateBundlePricing,
  calculateCartTotals,
  computeRackCounts,
  filterProducts,
  formatINR,
  validateNewsletterEmail,
  type CartItem,
  type ProductItem,
} from './storeLogic';

const sampleProducts: ProductItem[] = [
  {
    id: 'h1',
    name: 'Forest Heavyweight Hoodie',
    category: 'Hoodies',
    garmentType: 'hoodie',
    price: 1699,
    fabric: 'Brushed Cotton Fleece',
    gsmOrWeight: '420 GSM',
    fit: 'Relaxed',
    description: 'Warm pullover hoodie.',
    image: '/img/h1.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [{ name: 'Forest Green', hex: '#1e4631' }],
    frontDetail: 'Kangaroo pocket',
    backDetail: 'Clean fleece back',
    inStockStores: [],
    keywords: ['hoodie', 'fleece', 'pullover'],
  },
  {
    id: 't1',
    name: 'Navy Ringer Crew T-Shirt',
    category: 'T-Shirts',
    garmentType: 'tshirt',
    price: 699,
    fabric: 'Combed Cotton',
    gsmOrWeight: '220 GSM',
    fit: 'Regular',
    description: 'Minimal graphic tee.',
    image: '/img/t1.jpg',
    sizes: ['S', 'M', 'L'],
    colors: [{ name: 'Crisp White', hex: '#f4f4f2' }],
    frontDetail: 'Chest print',
    backDetail: 'Plain back',
    inStockStores: [],
    keywords: ['t-shirt', 'tee', 'graphic'],
  },
  {
    id: 's1',
    name: 'Espresso Twill Overshirt',
    category: 'Shirts',
    garmentType: 'shirt',
    price: 1499,
    fabric: 'Heavy Cotton Twill',
    gsmOrWeight: '310 GSM',
    fit: 'Structured',
    description: 'Button-down overshirt.',
    image: '/img/s1.jpg',
    sizes: ['38', '40', '42'],
    colors: [{ name: 'Espresso', hex: '#3a322d' }],
    frontDetail: 'Dual flap pockets',
    backDetail: 'Box pleat yoke',
    inStockStores: [],
    keywords: ['shirt', 'overshirt', 'dress'],
  },
];

test('formatINR renders grouped Indian rupees', () => {
  assert.equal(formatINR(1699), '₹1,699');
  assert.equal(formatINR(12450), '₹12,450');
});

test('calculateBundlePricing computes 10% savings accurately', () => {
  const result = calculateBundlePricing([1699, 699, 1499], 0.1);
  assert.equal(result.originalTotal, 3897);
  assert.equal(result.savings, 390);
  assert.equal(result.bundlePrice, 3507);
});

test('calculateCartTotals applies shipping fee below threshold and free above', () => {
  const smallCart: CartItem[] = [
    {
      productId: 't1',
      name: 'Navy Ringer Crew T-Shirt',
      category: 'T-Shirts',
      price: 699,
      size: 'M',
      color: 'Crisp White',
      quantity: 1,
      image: '/img/t1.jpg',
    },
  ];
  const smallTotals = calculateCartTotals(smallCart);
  assert.equal(smallTotals.subtotal, 699);
  assert.equal(smallTotals.shipping, 99);
  assert.equal(smallTotals.total, 798);

  const largeCart: CartItem[] = [{ ...smallCart[0], quantity: 3 }];
  const largeTotals = calculateCartTotals(largeCart, 'ELITE300');
  assert.equal(largeTotals.subtotal, 2097);
  assert.equal(largeTotals.discount, 300);
  assert.equal(largeTotals.shipping, 0);
  assert.equal(largeTotals.total, 1797);
});

test('calculateCartTotals ignores ELITE300 below minimum order value', () => {
  const cart: CartItem[] = [
    {
      productId: 's1',
      name: 'Espresso Twill Overshirt',
      category: 'Shirts',
      price: 1499,
      size: '40',
      color: 'Espresso',
      quantity: 1,
      image: '/img/s1.jpg',
    },
  ];
  const totals = calculateCartTotals(cart, 'ELITE300');
  assert.equal(totals.discount, 0);
  assert.equal(totals.discountLabel, null);
  assert.equal(totals.total, 1499);
});

test('filterProducts filters by category and search query', () => {
  assert.equal(filterProducts(sampleProducts, 'Hoodies').length, 1);
  assert.equal(filterProducts(sampleProducts, 'All', 'overshirt')[0].id, 's1');
  assert.equal(filterProducts(sampleProducts, 'T-Shirts', 'hoodie').length, 0);
});

test('computeRackCounts counts matching items per category', () => {
  const counts = computeRackCounts(sampleProducts, ['All', 'Hoodies', 'T-Shirts', 'Shirts']);
  assert.deepEqual(counts, { All: 3, Hoodies: 1, 'T-Shirts': 1, Shirts: 1 });
});

test('validateNewsletterEmail accepts valid emails and rejects empty/malformed ones', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('not-an-email').valid, false);
  assert.equal(validateNewsletterEmail('arjun@j4men.in').valid, true);
});
