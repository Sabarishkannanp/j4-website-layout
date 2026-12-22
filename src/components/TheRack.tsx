import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { RACK_CATEGORIES } from '../data/catalog';
import {
  computeRackCounts,
  filterProducts,
  formatINR,
  type ProductCategory,
  type ProductItem,
} from '../utils/storeLogic';
import { GarmentSvg } from './GarmentSvg';

interface TheRackProps {
  products: ProductItem[];
  activeCategory: ProductCategory;
  searchQuery: string;
  onSelectCategory: (cat: ProductCategory) => void;
  onClearSearch: () => void;
  onOpenProduct: (product: ProductItem) => void;
}

export function TheRack({
  products,
  activeCategory,
  searchQuery,
  onSelectCategory,
  onClearSearch,
  onOpenProduct,
}: TheRackProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const counts = computeRackCounts(products, RACK_CATEGORIES);
  const filtered = filterProducts(products, activeCategory, searchQuery);
  const hoveredProduct =
    filtered.find((p) => p.id === hoveredId) ?? (filtered.length > 0 ? filtered[0] : null);

  return (
    <section
      id="the-rack"
      className="w-full bg-[#fafaf8] border-y border-[#ebebea] mt-16 md:mt-20 py-14 md:py-16 scroll-mt-28"
      aria-labelledby="the-rack-heading"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        {/* Heading + Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#737373] uppercase mb-1">
              Explore the collection · <span className="tabular-nums">{filtered.length} pieces</span>
            </p>
            <h2
              id="the-rack-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141414]"
            >
              Every piece, on the rail.
            </h2>
          </div>

          {/* Interactive Category Filter Chips with counts */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter garments on the rail"
          >
            {RACK_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCategory(cat)}
                  className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#141414] text-white'
                      : 'bg-white text-[#3f3f3f] border border-[#e0e0dc] hover:border-[#141414]'
                  }`}
                >
                  {cat}{' '}
                  <span className={`tabular-nums ${isSelected ? 'text-white/75' : 'text-[#888888]'}`}>
                    ({counts[cat] ?? 0})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Search Feedback */}
        {searchQuery.trim() !== '' && (
          <div className="mb-6 flex items-center justify-between bg-white border border-[#e7e7e4] rounded-md px-4 py-2.5 text-sm">
            <p className="text-[#3f3f3f]">
              Showing <strong className="tabular-nums">{filtered.length}</strong> results for{' '}
              <strong className="text-[#141414]">"{searchQuery}"</strong>
            </p>
            <button
              type="button"
              onClick={onClearSearch}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#d97724] hover:text-[#b85f14] cursor-pointer"
            >
              Clear search <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Store Chrome Clothes Rail */}
        {filtered.length === 0 ? (
          <div className="py-16 text-center bg-white rounded-xl border border-[#e7e7e4]">
            <p className="text-base font-semibold text-[#141414]">No garments match that filter.</p>
            <p className="text-sm text-[#666666] mt-1">
              Try clearing your search or switching back to all pieces.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All');
                onClearSearch();
              }}
              className="mt-4 px-5 py-2.5 bg-[#141414] text-white text-xs font-semibold rounded-md cursor-pointer"
            >
              Reset Rack Filters
            </button>
          </div>
        ) : (
          <div className="relative pt-8 pb-4">
            {/* Chrome Hanging Rod */}
            <div
              aria-hidden="true"
              className="w-full h-3 rounded-full bg-gradient-to-b from-[#d4d8dd] via-[#f5f7f9] to-[#8f96a0] shadow-sm relative z-10"
            />
            {/* Rail end caps */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-0 top-6 w-2.5 h-7 rounded-full bg-[#6b7280] z-20"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute right-0 top-6 w-2.5 h-7 rounded-full bg-[#6b7280] z-20"
            />

            {/* Hanging Garments Row */}
            <div className="flex items-start gap-3 sm:gap-5 overflow-x-auto no-scrollbar -mt-3 pt-1 pb-8 px-2">
              {filtered.map((item) => {
                const isHovered = hoveredId === item.id;
                const primaryColor = item.colors[0];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setHoveredId(item.id)}
                    onFocus={() => setHoveredId(item.id)}
                    onClick={() => onOpenProduct(item)}
                    aria-label={`Inspect ${item.name} (${formatINR(item.price)})`}
                    className={`group relative shrink-0 w-[148px] sm:w-[168px] flex flex-col items-center transition-all duration-300 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d97724] rounded-lg pt-1 ${
                      isHovered
                        ? '-translate-y-1 scale-105 z-20'
                        : hoveredId
                        ? 'opacity-75 hover:opacity-100'
                        : 'opacity-100'
                    }`}
                  >
                    <div className="w-full aspect-[4/5] drop-shadow-md transition-transform duration-300 group-hover:scale-[1.03]">
                      <GarmentSvg
                        type={item.garmentType}
                        color={primaryColor.hex}
                        accentColor={primaryColor.accentHex}
                        view="front"
                        showHanger
                      />
                    </div>
                    <span className="mt-1 text-xs font-semibold text-[#141414] text-center line-clamp-1 px-1">
                      {item.name}
                    </span>
                    <span className="text-[11px] font-medium text-[#5c5c5c] tabular-nums">
                      {formatINR(item.price)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Hanger Spotlight Readout Below the Rail */}
            {hoveredProduct && (
              <div className="mt-2 bg-white border border-[#e7e7e4] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-16 h-20 rounded-md overflow-hidden bg-[#f4f4f2] shrink-0 border border-[#ebebea]">
                    <img
                      src={hoveredProduct.image}
                      alt={hoveredProduct.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      style={{ objectPosition: hoveredProduct.imagePosition ?? '50% 18%' }}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#737373] uppercase tracking-wider">
                      {hoveredProduct.category} · {hoveredProduct.gsmOrWeight} · {hoveredProduct.fit}
                    </p>
                    <h3 className="text-base sm:text-lg font-bold text-[#141414] truncate">
                      {hoveredProduct.name}
                    </h3>
                    <p className="text-sm font-semibold text-[#d97724] tabular-nums">
                      {formatINR(hoveredProduct.price)}{' '}
                      {hoveredProduct.originalPrice && (
                        <span className="text-xs text-[#888888] line-through font-normal ml-1.5">
                          {formatINR(hoveredProduct.originalPrice)}
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenProduct(hoveredProduct)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#141414] hover:bg-[#d97724] text-white text-xs font-semibold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Lift Off Rack
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
