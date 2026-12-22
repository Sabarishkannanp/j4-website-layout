import { useState } from 'react';
import { Heart, Plus } from 'lucide-react';
import { DROP_CARDS, PRODUCTS } from '../data/catalog';
import { formatINR, type ProductItem } from '../utils/storeLogic';

interface PickADropProps {
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: ProductItem) => void;
  onInspectProduct: (productId: string) => void;
}

export function PickADrop({
  wishlistIds,
  onToggleWishlist,
  onQuickAdd,
  onInspectProduct,
}: PickADropProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [tilt, setTilt] = useState<Record<string, { rx: number; ry: number }>>({});

  const baseAngles = [-5, -1.5, 1.5, 5];
  const baseOffsets = [14, 0, 0, 14];

  const handleMouseMove = (id: string, e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt((prev) => ({ ...prev, [id]: { rx: -y * 10, ry: x * 10 } }));
  };

  const resetTilt = (id: string) => {
    setHoveredId(null);
    setTilt((prev) => ({ ...prev, [id]: { rx: 0, ry: 0 } }));
  };

  return (
    <section
      className="max-w-[1280px] mx-auto px-4 md:px-6 mt-16 md:mt-20"
      aria-labelledby="pick-drop-heading"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-10">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#737373] uppercase mb-1">
            Signature Colorways
          </p>
          <h2 id="pick-drop-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141414]">
            Pick a Drop
          </h2>
        </div>
        <p className="text-xs text-[#666666]">Tilt a card, press it, or tap + to add straight to bag.</p>
      </div>

      {/* Fanned curve of bold solid-color menswear cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 items-center pt-2 pb-6">
        {DROP_CARDS.map((card, idx) => {
          const product = PRODUCTS.find((p) => p.id === card.productId);
          if (!product) return null;
          const isSaved = wishlistIds.includes(card.productId);
          const isHovered = hoveredId === card.id;
          const currentTilt = tilt[card.id] ?? { rx: 0, ry: 0 };

          return (
            <div
              key={card.id}
              onMouseEnter={() => setHoveredId(card.id)}
              onMouseMove={(e) => handleMouseMove(card.id, e)}
              onMouseLeave={() => resetTilt(card.id)}
              className="relative group rounded-2xl overflow-hidden aspect-[3/4] transition-all duration-200 active:scale-[0.97] cursor-pointer shadow-sm"
              style={{
                backgroundColor: card.bgColor,
                transform: isHovered
                  ? `perspective(900px) rotateX(${currentTilt.rx}deg) rotateY(${currentTilt.ry}deg) translateY(-10px) scale(1.02)`
                  : `perspective(900px) rotate(${baseAngles[idx]}deg) translateY(${baseOffsets[idx]}px)`,
                zIndex: isHovered ? 20 : 10 - idx,
              }}
              onClick={() => onInspectProduct(card.productId)}
            >
              {/* Huge condensed display title behind the model */}
              <div
                aria-hidden="true"
                className="absolute inset-x-3 top-5 font-display text-5xl sm:text-[54px] font-extrabold text-white/95 leading-[0.88] tracking-tight text-center select-none pointer-events-none"
              >
                <div>{card.titleTop}</div>
                <div className="text-white/75">{card.titleBottom}</div>
              </div>

              {/* Wishlist Heart at Top Right */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleWishlist(card.productId);
                }}
                aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-[#141414] transition-colors cursor-pointer"
              >
                <Heart className={`w-4 h-4 ${isSaved ? 'fill-[#b92929] text-[#b92929]' : ''}`} />
              </button>

              {/* Model standing in front of condensed title */}
              <div className="absolute inset-x-5 top-28 bottom-16 rounded-t-full overflow-hidden shadow-xl">
                <img
                  src={card.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: card.imagePosition ?? '50% 18%' }}
                />
              </div>

              {/* Bottom bar: price bottom left + round black plus button bottom right */}
              <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between z-20">
                <div>
                  <p className="text-[11px] font-medium text-white/80">{card.fabricNote}</p>
                  <p className="text-lg font-extrabold text-white tabular-nums leading-tight">
                    {formatINR(card.price)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onQuickAdd(product);
                  }}
                  aria-label={`Quick add ${product.name} to bag`}
                  className="w-10 h-10 rounded-full bg-[#141414] hover:bg-[#d97724] text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
