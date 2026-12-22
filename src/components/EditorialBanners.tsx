import { ArrowRight } from 'lucide-react';
import { ASSETS, SIX_MOODS } from '../data/catalog';
import { formatINR, type ProductCategory } from '../utils/storeLogic';

interface EditorialBannersProps {
  onSelectCategory: (cat: ProductCategory) => void;
}

export function EditorialBanners({ onSelectCategory }: EditorialBannersProps) {
  return (
    <div className="w-full space-y-12 md:space-y-16 mt-12 md:mt-16">
      {/* Party Edit Banner — matching reference layout */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-6" aria-labelledby="party-edit-heading">
        <div className="flex items-end justify-between mb-4">
          <h2 id="party-edit-heading" className="text-xl sm:text-2xl font-bold text-[#141414]">
            Evening &amp; Party Edit
          </h2>
          <button
            type="button"
            onClick={() => onSelectCategory('Shirts')}
            className="text-xs font-semibold text-[#141414] hover:text-[#d97724] inline-flex items-center gap-1 cursor-pointer"
          >
            View Shirts <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onSelectCategory('Shirts')}
          className="group relative w-full h-[300px] sm:h-[380px] rounded-lg overflow-hidden bg-[#1a1816] text-left cursor-pointer block"
        >
          <img
            src={ASSETS.bannerParty}
            alt="Men wearing cognac brown overshirt layered over charcoal shirt"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[70%_18%] transition-transform duration-700 group-hover:scale-[1.03]"
          />
          {/* Solid-to-fade left scrim hides any wall text and guarantees WCAG AA contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#121110] via-[#121110]/95 via-[44%] to-transparent" />
          <div className="absolute inset-y-0 left-0 flex flex-col justify-center px-8 sm:px-14 max-w-lg">
            <h3 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-none">
              <span className="italic">PARTY</span> READY
            </h3>
            <p className="mt-3 text-sm sm:text-base text-white/85 leading-relaxed">
              Structured overshirts and evening layers cut to move cleanly from dinner to after-hours.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#f5b46e]">
              Explore Overshirts
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </div>
        </button>

        {/* 2-Column Promo Split matching reference layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
          <button
            type="button"
            onClick={() => onSelectCategory('Polos')}
            className="group relative h-[220px] sm:h-[250px] rounded-lg overflow-hidden bg-[#e8eff3] text-left cursor-pointer"
          >
            <img
              src={ASSETS.bannerPolo}
              alt="Coastal colorblock knit polo shirt"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[66%_16%] transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 via-[45%] to-transparent" />
            <div className="absolute inset-y-0 left-0 flex flex-col justify-center px-7 max-w-[260px]">
              <h3 className="font-display text-3xl font-extrabold text-[#141414] leading-tight">
                POLOS FOR EVERY OCCASION
              </h3>
              <p className="mt-2 text-sm font-semibold text-[#3f3f3f] tabular-nums">
                ₹999 Onwards
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectCategory('Hoodies')}
            className="group relative h-[220px] sm:h-[250px] rounded-lg overflow-hidden bg-[#e6ebe6] text-left cursor-pointer"
          >
            <img
              src={ASSETS.catHoodie}
              alt="Heavyweight forest green fleece hoodie"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[50%_10%] transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#f4f6f2] via-[#f4f6f2]/85 via-[44%] to-transparent" />
            <div className="absolute inset-y-0 left-0 flex flex-col justify-center px-7 max-w-[280px]">
              <h3 className="font-display text-3xl font-extrabold text-[#1d4732] leading-tight">
                HEAVY HOODIE EDIT
              </h3>
              <p className="mt-1 text-xs font-semibold tracking-wider text-[#3d4d42] uppercase">
                Sizes 36 – 44 · 420 GSM Fleece
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Six Moods — Adapted cleanly from prompt #2 into the menswear edit */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-6" aria-labelledby="six-moods-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#737373] uppercase mb-1">
              The J4 Archive
            </p>
            <h2 id="six-moods-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141414]">
              Six Moods.{' '}
              <span className="bg-gradient-to-r from-[#7c2224] to-[#d97724] bg-clip-text text-transparent">
                Modern Menswear
              </span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#5c5c5c] sm:text-right">
            Cut for comfort, built for everyday rotation.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {SIX_MOODS.map((mood) => (
            <button
              key={mood.id}
              type="button"
              onClick={() => onSelectCategory(mood.category)}
              className="group text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d97724] rounded-md"
            >
              {/* Arch-topped clean editorial window */}
              <div className="relative aspect-[3/4] rounded-t-full rounded-b-md overflow-hidden bg-[#f4f4f2] border border-[#e3dfd7] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[#d97724]">
                <img
                  src={mood.image}
                  alt={`${mood.label} — ${mood.subtitle}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: mood.objectPosition ?? '50% 20%' }}
                />
              </div>
              <div className="mt-3 text-center">
                <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#141414]">
                  {mood.label}
                </p>
                <p className="mt-0.5 text-[11px] text-[#666666] tabular-nums">
                  From {formatINR(mood.startingPrice)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Feature Coastal Polo Banner (reference: POLOS FOR EVERY OCCASION!) */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-6" aria-label="Coastal Polo Campaign">
        <div className="relative rounded-lg overflow-hidden min-h-[340px] sm:min-h-[420px] bg-[#dbe8ef]">
          <img
            src={ASSETS.bannerPolo}
            alt="Man in colorblock knit polo leaning on coastal pillar"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[64%_18%] absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#eef4f8]/95 via-[#eef4f8]/65 to-transparent" />
          <div className="relative z-10 flex flex-col justify-center min-h-[340px] sm:min-h-[420px] px-8 sm:px-16 max-w-xl">
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-[#141414] leading-[0.98] tracking-tight">
              SHIRTS &amp; POLOS
              <br />
              FOR EVERY DAY
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#3a3a3a]">
              Breathable knit polos and crisp cotton button-downs tailored for warm commutes and weekends.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectCategory('Polos')}
                className="inline-flex items-center gap-2 bg-[#141414] hover:bg-[#d97724] text-white text-sm font-bold px-5 py-3 rounded-md transition-colors cursor-pointer tabular-nums"
              >
                Starting At ₹999
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
