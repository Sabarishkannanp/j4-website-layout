import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  ShoppingBag,
  X,
} from 'lucide-react';
import { formatINR, type ProductItem } from '../utils/storeLogic';
import { GarmentSvg } from './GarmentSvg';

interface RackDetailModalProps {
  product: ProductItem | null;
  products: ProductItem[];
  wishlistIds: string[];
  onClose: () => void;
  onSelectProduct: (product: ProductItem) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: ProductItem, size: string, colorName: string, colorHex: string) => void;
}

export function RackDetailModal({
  product,
  products,
  wishlistIds,
  onClose,
  onSelectProduct,
  onToggleWishlist,
  onAddToCart,
}: RackDetailModalProps) {
  const [view, setView] = useState<'front' | 'back' | 'photo'>('front');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [colorIdx, setColorIdx] = useState(0);
  const [showAvailability, setShowAvailability] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  useEffect(() => {
    setView('front');
    setSelectedSize('');
    setColorIdx(0);
    setShowAvailability(false);
    setSizeError(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const idx = products.findIndex((p) => p.id === product.id);
  const prevProduct = products[(idx - 1 + products.length) % products.length];
  const nextProduct = products[(idx + 1) % products.length];
  const activeColor = product.colors[colorIdx] ?? product.colors[0];
  const isSaved = wishlistIds.includes(product.id);

  const handleAdd = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    onAddToCart(product, selectedSize, activeColor.name, activeColor.hex);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rack-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-[#e7e7e4]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar: Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close garment detail"
          className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#f4f4f2] hover:bg-[#141414] hover:text-white text-xs font-semibold text-[#141414] transition-colors cursor-pointer"
        >
          Close <X className="w-3.5 h-3.5" />
        </button>

        {/* Left / Right Hanger Navigation */}
        <button
          type="button"
          onClick={() => onSelectProduct(prevProduct)}
          aria-label={`Previous piece: ${prevProduct.name}`}
          className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-md border border-[#e5e5e2] items-center justify-center text-[#141414] hover:border-[#141414] cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => onSelectProduct(nextProduct)}
          aria-label={`Next piece: ${nextProduct.name}`}
          className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-md border border-[#e5e5e2] items-center justify-center text-[#141414] hover:border-[#141414] cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left: Interactive Garment Stage with Front / Back / Model toggle */}
          <div className="md:col-span-6 bg-[#f6f6f4] p-6 sm:p-10 flex flex-col items-center justify-between border-b md:border-b-0 md:border-r border-[#ebebea]">
            <div className="w-full max-w-[290px] aspect-[4/5] flex items-center justify-center">
              {view === 'photo' ? (
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-xl shadow-md"
                  style={{ objectPosition: product.imagePosition ?? '50% 18%' }}
                />
              ) : (
                <GarmentSvg
                  type={product.garmentType}
                  color={activeColor.hex}
                  accentColor={activeColor.accentHex}
                  view={view}
                  showHanger
                  className="w-full h-full drop-shadow-lg transition-all duration-300"
                />
              )}
            </div>

            {/* Front / Back / On Model Toggle */}
            <div className="mt-6 flex items-center gap-1 p-1 bg-white border border-[#e2e2de] rounded-lg">
              {(
                [
                  { id: 'front', label: 'Front' },
                  { id: 'back', label: 'Back' },
                  { id: 'photo', label: 'On Model' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setView(tab.id)}
                  className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    view === tab.id
                      ? 'bg-[#141414] text-white'
                      : 'text-[#5c5c5c] hover:text-[#141414]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-[#666666] text-center max-w-xs">
              {view === 'back' ? product.backDetail : product.frontDetail}
            </p>
          </div>

          {/* Right: Purchase & Sizing Module */}
          <div className="md:col-span-6 p-6 sm:p-10 flex flex-col justify-center">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#737373]">
              {product.category} · {product.gsmOrWeight} · {product.fit}
            </p>
            <h2
              id="rack-modal-title"
              className="mt-2 text-2xl font-bold tracking-[0.06em] uppercase text-[#141414]"
            >
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-3 tabular-nums">
              <span className="text-2xl font-extrabold text-[#141414]">
                {formatINR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-[#8a8a86] line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
              <span className="text-xs text-[#1d4732] font-semibold">Inclusive of all taxes</span>
            </div>

            <p className="mt-4 text-sm text-[#4f4f4f] leading-relaxed">{product.description}</p>

            {/* Color Swatches */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-[#141414] mb-2">
                Color: <span className="font-normal text-[#5c5c5c]">{activeColor.name}</span>
              </p>
              <div className="flex items-center gap-2.5">
                {product.colors.map((swatch, i) => (
                  <button
                    key={swatch.name}
                    type="button"
                    onClick={() => setColorIdx(i)}
                    aria-label={`Select color ${swatch.name}`}
                    className={`w-8 h-8 rounded-full border-2 transition-transform cursor-pointer ${
                      i === colorIdx
                        ? 'border-[#141414] scale-110 ring-2 ring-[#d97724]/30'
                        : 'border-black/15 hover:scale-105'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size Chips 36–44 */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-[#141414]">Select Size (Chest inches)</p>
                {sizeError && (
                  <span className="text-xs font-semibold text-[#b92929]">
                    Please select a size first
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeError(false);
                    }}
                    className={`w-12 h-10 rounded-md text-xs font-bold tabular-nums border transition-colors cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#141414] text-white border-[#141414]'
                        : 'bg-white text-[#141414] border-[#d6d6d2] hover:border-[#141414]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-7 flex items-center gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 py-3.5 px-5 rounded-md bg-[#141414] hover:bg-[#d97724] text-white text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                {selectedSize ? `Add Size ${selectedSize} to Bag` : 'Select a Size'}
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
                className={`w-12 h-12 rounded-md border flex items-center justify-center transition-colors cursor-pointer ${
                  isSaved
                    ? 'border-[#b92929] bg-[#b92929]/10 text-[#b92929]'
                    : 'border-[#d6d6d2] text-[#141414] hover:border-[#141414]'
                }`}
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Store Availability Toggle */}
            <div className="mt-5 pt-4 border-t border-[#ebebea]">
              <button
                type="button"
                onClick={() => setShowAvailability((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141414] hover:text-[#d97724] underline underline-offset-4 cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                {showAvailability ? 'Hide store availability' : 'See availability in stores'}
              </button>

              {showAvailability && (
                <div className="mt-3 space-y-2">
                  {product.inStockStores.map((loc) => (
                    <div
                      key={loc.store}
                      className="flex items-center justify-between text-xs bg-[#f6f6f4] rounded-md px-3 py-2"
                    >
                      <span className="text-[#2c2c2c]">
                        <strong>{loc.city}</strong> · {loc.store}
                      </span>
                      <span
                        className={`font-semibold ${
                          loc.status === 'In Stock' ? 'text-[#1d4732]' : 'text-[#b85f14]'
                        }`}
                      >
                        {loc.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
