import { useState } from 'react';
import {
  Heart,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  Truck,
  RotateCcw,
  Gift,
  User,
  X,
} from 'lucide-react';
import type { ProductCategory } from '../utils/storeLogic';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  wishlistCount: number;
  cartCount: number;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onOpenStores: () => void;
  onOpenAccount: () => void;
  onSelectCategory: (cat: ProductCategory) => void;
}

export function Navbar({
  searchQuery,
  onSearchChange,
  wishlistCount,
  cartCount,
  onOpenWishlist,
  onOpenCart,
  onOpenStores,
  onOpenAccount,
  onSelectCategory,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.querySelector('#the-rack');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const quickLinks: { label: string; category: ProductCategory }[] = [
    { label: 'Hoodies', category: 'Hoodies' },
    { label: 'T-Shirts', category: 'T-Shirts' },
    { label: 'Shirts', category: 'Shirts' },
    { label: 'Polos', category: 'Polos' },
    { label: 'Jackets', category: 'Jackets' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-[#e7e7e4]">
      {/* Slim dark utility bar matching reference storefront */}
      <div className="hidden md:block bg-[#141414] text-white/90 text-[11px] tracking-wide">
        <div className="max-w-[1280px] mx-auto px-6 h-8 flex items-center justify-between">
          <div className="flex items-center gap-6 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[#e6984d]" aria-hidden="true" />
              Free Shipping above ₹999
            </span>
            <span className="inline-flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5 text-[#e6984d]" aria-hidden="true" />
              Easy 30-Day Exchange
            </span>
            <a
              href="#gift-fashion"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Gift className="w-3.5 h-3.5 text-[#e6984d]" aria-hidden="true" />
              Online Gift Card
            </a>
          </div>
          <div className="flex items-center gap-5 whitespace-nowrap">
            <button
              type="button"
              onClick={onOpenStores}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-white/70" aria-hidden="true" />
              Store Locator
            </button>
            <a href="#footer-help" className="hover:text-white transition-colors">
              Help
            </a>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#top"
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d97724] rounded"
          aria-label="J4 Home"
        >
          <img
            src="./assets/aistudio/image_6fd12e53.png"
            alt="J4 Since 2015"
            className="h-9 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Clean Search + Navigation Links */}
        <div className="hidden md:flex flex-1 items-center gap-6 min-w-0">
          <form
            onSubmit={handleSearchSubmit}
            className="relative flex-1 max-w-md"
            role="search"
          >
            <Search
              className="w-4 h-4 text-[#6d6d6d] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search hoodies, t-shirts, overshirts, polos..."
              aria-label="Search menswear catalog"
              className="w-full h-10 pl-10 pr-4 bg-[#f4f4f2] text-sm text-[#141414] placeholder:text-[#737373] rounded-md border border-transparent focus:border-[#d97724] focus:bg-white focus:outline-none transition-colors"
            />
          </form>

          <nav
            className="hidden lg:flex items-center gap-5 text-sm font-medium text-[#3b3b3b]"
            aria-label="Primary categories"
          >
            {quickLinks.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onSelectCategory(item.category)}
                className="whitespace-nowrap shrink-0 hover:text-[#141414] hover:underline underline-offset-4 decoration-[#d97724] decoration-2 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Zone 3: Account, Wishlist, Basket */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAccount}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#d97724] hover:bg-[#b85f14] text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <User className="w-3.5 h-3.5" aria-hidden="true" />
            Sign In
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Wishlist (${wishlistCount} saved items)`}
            className="relative inline-flex flex-col items-center justify-center w-10 h-10 rounded-md hover:bg-[#f4f4f2] transition-colors cursor-pointer"
          >
            <Heart className="w-[18px] h-[18px] text-[#141414]" aria-hidden="true" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#141414] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Shopping bag (${cartCount} items)`}
            className="relative inline-flex flex-col items-center justify-center w-10 h-10 rounded-md hover:bg-[#f4f4f2] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-[18px] h-[18px] text-[#141414]" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#d97724] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md hover:bg-[#f4f4f2] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-[#141414]" />
            ) : (
              <Menu className="w-5 h-5 text-[#141414]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Search & Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#e7e7e4] bg-white px-4 py-4 space-y-4">
          <form onSubmit={handleSearchSubmit} className="relative" role="search">
            <Search
              className="w-4 h-4 text-[#6d6d6d] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search hoodies, tees, shirts..."
              aria-label="Search menswear"
              className="w-full h-11 pl-10 pr-4 bg-[#f4f4f2] text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-[#d97724]"
            />
          </form>
          <div className="flex flex-wrap gap-2">
            {quickLinks.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  onSelectCategory(item.category);
                  setMobileMenuOpen(false);
                }}
                className="px-3.5 py-2 text-xs font-semibold bg-[#f4f4f2] text-[#141414] rounded-md"
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 pt-2 border-t border-[#e7e7e4]">
            <button
              type="button"
              onClick={() => {
                onOpenAccount();
                setMobileMenuOpen(false);
              }}
              className="flex-1 py-2.5 text-xs font-semibold bg-[#d97724] text-white rounded-md"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenStores();
                setMobileMenuOpen(false);
              }}
              className="flex-1 py-2.5 text-xs font-semibold border border-[#d6d6d2] text-[#141414] rounded-md"
            >
              Find Store
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
