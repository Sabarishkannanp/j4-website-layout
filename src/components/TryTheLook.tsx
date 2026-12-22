import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Plus, ShoppingBag } from 'lucide-react';
import { OUTFIT_LOOKS, type LookPiece } from '../data/catalog';
import { calculateBundlePricing, formatINR } from '../utils/storeLogic';

interface TryTheLookProps {
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddPiece: (piece: LookPiece) => void;
  onAddFullLook: (lookId: string, pieces: LookPiece[]) => void;
}

export function TryTheLook({
  wishlistIds,
  onToggleWishlist,
  onAddPiece,
  onAddFullLook,
}: TryTheLookProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef<number | null>(null);

  const count = OUTFIT_LOOKS.length;
  const activeLook = OUTFIT_LOOKS[activeIndex];
  const bundle = calculateBundlePricing(activeLook.pieces.map((p) => p.price), 0.1);

  const prev = () => setActiveIndex((i) => (i - 1 + count) % count);
  const next = () => setActiveIndex((i) => (i + 1) % count);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (delta > 50) prev();
    else if (delta < -50) next();
  };

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <section
      id="try-the-look"
      className="max-w-[1280px] mx-auto px-4 md:px-6 mt-16 md:mt-20 scroll-mt-28"
      aria-labelledby="try-look-heading"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#737373] uppercase mb-1">
            Curated Styling
          </p>
          <h2 id="try-look-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141414]">
            Try the Look.
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs font-medium text-[#5c5c5c] tabular-nums">
            {activeIndex + 1} of {count} · <strong className="text-[#141414]">{activeLook.title}</strong>
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous styled look"
              className="w-9 h-9 rounded-full border border-[#d6d6d2] hover:border-[#141414] flex items-center justify-center text-[#141414] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next styled look"
              className="w-9 h-9 rounded-full border border-[#d6d6d2] hover:border-[#141414] flex items-center justify-center text-[#141414] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Drag/scroll outfit stage with sharp center & blurred side looks */}
        <div
          className="lg:col-span-7 relative min-h-[420px] sm:min-h-[480px] rounded-xl bg-[#f6f6f4] border border-[#ebebea] overflow-hidden flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          <div className="relative w-full h-full flex items-center justify-center px-4">
            {OUTFIT_LOOKS.map((look, idx) => {
              const offset = getOffset(idx);
              if (Math.abs(offset) > 2) return null;
              const isCenter = offset === 0;
              const translateX = offset * 185;
              const scale = isCenter ? 1 : Math.abs(offset) === 1 ? 0.78 : 0.62;
              const opacity = isCenter ? 1 : Math.abs(offset) === 1 ? 0.48 : 0.18;
              const zIndex = 30 - Math.abs(offset) * 10;

              return (
                <button
                  key={look.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select outfit ${look.title}`}
                  className="absolute w-[230px] sm:w-[270px] aspect-[3/4] rounded-xl overflow-hidden bg-white shadow-sm border border-black/10 transition-all duration-500 ease-out cursor-pointer"
                  style={{
                    transform: `translateX(${translateX}px) scale(${scale})`,
                    opacity,
                    zIndex,
                    filter: isCenter ? 'blur(0px)' : 'blur(2.5px)',
                  }}
                >
                  <img
                    src={look.modelImage}
                    alt={`${look.title} — ${look.tagline}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: look.imagePosition ?? '50% 18%' }}
                  />
                  {isCenter && (
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/35 to-transparent text-left">
                      <p className="text-sm font-bold text-white">{look.title}</p>
                      <p className="text-[11px] text-white/80">{look.tagline}</p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
          <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[11px] font-medium tracking-wider uppercase text-[#6a6a66]">
            Drag or use arrows to browse looks
          </p>
        </div>

        {/* Right: "In this look" itemized panel with 10% bundle discount */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#e7e7e4] bg-white p-6">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#ebebea]">
              <div>
                <h3 className="text-lg font-bold text-[#141414]">In this look</h3>
                <p className="text-xs text-[#666666] mt-0.5">
                  {activeLook.pieces.length} styled pieces · 10% off full bundle
                </p>
              </div>
              <span className="text-xs font-semibold text-[#1d4732] tabular-nums">
                Save {formatINR(bundle.savings)}
              </span>
            </div>

            <div className="divide-y divide-[#f0f0ed] mt-2">
              {activeLook.pieces.map((piece, i) => {
                const isSaved = wishlistIds.includes(piece.productId);
                return (
                  <div key={`${piece.productId}-${i}`} className="py-3.5 flex items-center gap-3.5">
                    <div className="w-14 h-16 rounded-md overflow-hidden bg-[#f4f4f2] shrink-0 border border-[#ecece9]">
                      <img
                        src={piece.image}
                        alt={piece.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] text-[#737373] uppercase tracking-wider">
                        {piece.role}
                      </p>
                      <p className="text-sm font-semibold text-[#141414] truncate">{piece.name}</p>
                      <p className="text-xs font-medium text-[#3f3f3f] tabular-nums mt-0.5">
                        {formatINR(piece.price)} <span className="text-[#8a8a86]">· Size {piece.size}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(piece.productId)}
                        aria-label={isSaved ? `Remove ${piece.name} from wishlist` : `Save ${piece.name} to wishlist`}
                        className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                          isSaved
                            ? 'border-[#b92929] bg-[#b92929]/10 text-[#b92929]'
                            : 'border-[#e0e0dc] text-[#555555] hover:border-[#141414]'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddPiece(piece)}
                        aria-label={`Add ${piece.name} to bag`}
                        className="w-8 h-8 rounded-full bg-[#141414] hover:bg-[#d97724] text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bundle Pricing Summary & Primary CTA */}
          <div className="pt-5 mt-4 border-t border-[#e7e7e4]">
            <div className="flex items-baseline justify-between mb-3">
              <div>
                <p className="text-xs text-[#666666]">Full look bundle (10% off)</p>
                <p className="text-xs text-[#888888] line-through tabular-nums">
                  {formatINR(bundle.originalTotal)}
                </p>
              </div>
              <p className="text-2xl font-extrabold text-[#141414] tabular-nums">
                {formatINR(bundle.bundlePrice)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onAddFullLook(activeLook.id, activeLook.pieces)}
              className="w-full py-3.5 rounded-md bg-[#141414] hover:bg-[#d97724] text-white text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              Add full look to bag
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
