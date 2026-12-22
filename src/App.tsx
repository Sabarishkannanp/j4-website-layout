import { useEffect, useState } from 'react';
import { PRODUCTS, type LookPiece } from './data/catalog';
import {
  type CartItem,
  type ProductCategory,
  type ProductItem,
} from './utils/storeLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EditorialBanners } from './components/EditorialBanners';
import { TryTheLook } from './components/TryTheLook';
import { PickADrop } from './components/PickADrop';
import { TheRack } from './components/TheRack';
import { RackDetailModal } from './components/RackDetailModal';
import { StyleReelsSection } from './components/StyleReelsSection';
import { ExploreAndFooter } from './components/ExploreAndFooter';
import {
  AccountModal,
  CartDrawer,
  StoreLocatorModal,
  WishlistDrawer,
} from './components/DrawersAndModals';

const STORAGE_CART = 'j4_men_cart_v1';
const STORAGE_WISHLIST = 'j4_men_wishlist_v1';
const STORAGE_PROMO = 'j4_men_promo_v1';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => loadJson(STORAGE_CART, []));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadJson(STORAGE_WISHLIST, [])
  );
  const [promoCode, setPromoCode] = useState<string>(() =>
    loadJson(STORAGE_PROMO, '')
  );

  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [storesOpen, setStoresOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PROMO, JSON.stringify(promoCode));
    } catch {
      // Ignore storage quota issues
    }
  }, [promoCode]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((current) => (current === msg ? null : current));
    }, 2600);
  };

  const handleSelectCategory = (cat: ProductCategory) => {
    const rackSupported: ProductCategory[] = [
      'All',
      'Hoodies',
      'T-Shirts',
      'Shirts',
      'Polos',
      'Jackets',
    ];
    setActiveCategory(rackSupported.includes(cat) ? cat : 'All');
    const el = document.querySelector('#the-rack');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const addItemToCart = (newItem: CartItem) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) =>
          i.productId === newItem.productId &&
          i.size === newItem.size &&
          i.color === newItem.color
      );
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + newItem.quantity };
        return copy;
      }
      return [...prev, newItem];
    });
  };

  const handleAddProduct = (
    product: ProductItem,
    size: string,
    colorName: string,
    colorHex: string
  ) => {
    addItemToCart({
      productId: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      size,
      color: colorName,
      quantity: 1,
      image: product.image,
      garmentType: product.garmentType,
      colorHex,
    });
    setSelectedProduct(null);
    setCartOpen(true);
    showToast(`Added ${product.name} (${size}) to bag`);
  };

  const handleQuickAdd = (product: ProductItem) => {
    const primary = product.colors[0];
    addItemToCart({
      productId: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      size: product.sizes[1] ?? product.sizes[0],
      color: primary.name,
      quantity: 1,
      image: product.image,
      garmentType: product.garmentType,
      colorHex: primary.hex,
    });
    showToast(`Added ${product.name} to bag`);
  };

  const handleAddPiece = (piece: LookPiece) => {
    addItemToCart({
      productId: piece.productId,
      name: piece.name,
      category: piece.role,
      price: piece.price,
      size: piece.size,
      color: piece.color,
      quantity: 1,
      image: piece.image,
    });
    showToast(`Added ${piece.name} to bag`);
  };

  const handleAddFullLook = (lookId: string, pieces: LookPiece[]) => {
    for (const piece of pieces) {
      addItemToCart({
        productId: piece.productId,
        name: piece.name,
        category: piece.role,
        price: piece.price,
        size: piece.size,
        color: piece.color,
        quantity: 1,
        image: piece.image,
        bundleId: lookId,
      });
    }
    setPromoCode('LOOK10');
    setCartOpen(true);
    showToast('Added full look with 10% bundle code LOOK10');
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return next;
    });
  };

  const handleUpdateQty = (index: number, delta: number) => {
    setCart((prev) => {
      const next = [...prev];
      const updated = next[index].quantity + delta;
      if (updated <= 0) {
        next.splice(index, 1);
      } else {
        next[index] = { ...next[index], quantity: updated };
      }
      return next;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleInspectById = (productId: string) => {
    const found = PRODUCTS.find((p) => p.id === productId);
    if (found) setSelectedProduct(found);
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="min-h-screen bg-white text-[#141414] overflow-x-clip">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        wishlistCount={wishlistIds.length}
        cartCount={cartCount}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenStores={() => setStoresOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onSelectCategory={handleSelectCategory}
      />

      <main>
        <HeroSection
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          onCopyPromo={(code) => {
            setPromoCode(code);
            showToast(`Promo code ${code} applied to your bag`);
            setCartOpen(true);
          }}
        />

        <EditorialBanners onSelectCategory={handleSelectCategory} />

        <TryTheLook
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddPiece={handleAddPiece}
          onAddFullLook={handleAddFullLook}
        />

        <PickADrop
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickAdd={handleQuickAdd}
          onInspectProduct={handleInspectById}
        />

        <TheRack
          products={PRODUCTS}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onSelectCategory={setActiveCategory}
          onClearSearch={() => setSearchQuery('')}
          onOpenProduct={setSelectedProduct}
        />

        <StyleReelsSection
          onPurchaseCollection={() => handleSelectCategory('All')}
          onInspectProductId={handleInspectById}
        />

        <ExploreAndFooter
          onSelectCategory={handleSelectCategory}
          onOpenStores={() => setStoresOpen(true)}
          onOpenGiftToast={() => showToast('Gift Cards start at ₹500 — visit any store or bag checkout')}
        />
      </main>

      {/* Modals & Drawers */}
      <RackDetailModal
        product={selectedProduct}
        products={PRODUCTS}
        wishlistIds={wishlistIds}
        onClose={() => setSelectedProduct(null)}
        onSelectProduct={setSelectedProduct}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddProduct}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        promoCode={promoCode}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onApplyPromo={(code) => {
          setPromoCode(code);
          showToast(code ? `Promo code ${code} applied` : 'Promo code cleared');
        }}
        onOrderComplete={() => {
          setCart([]);
          setPromoCode('');
        }}
      />

      <WishlistDrawer
        open={wishlistOpen}
        products={wishlistProducts}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onMoveToBag={(product) => {
          handleQuickAdd(product);
          setWishlistIds((prev) => prev.filter((id) => id !== product.id));
        }}
      />

      <StoreLocatorModal open={storesOpen} onClose={() => setStoresOpen(false)} />
      <AccountModal open={accountOpen} onClose={() => setAccountOpen(false)} />

      {/* Subtle Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-lg bg-[#141414] text-white text-xs font-semibold shadow-xl border border-white/10 whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
