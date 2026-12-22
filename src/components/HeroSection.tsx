import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Truck } from 'lucide-react';
import { CATEGORY_THUMBS, HERO_SLIDES } from '../data/catalog';
import type { ProductCategory } from '../utils/storeLogic';

interface HeroSectionProps {
  activeCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  onCopyPromo: (code: string) => void;
}

export function HeroSection({
  activeCategory,
  onSelectCategory,
  onCopyPromo,
}: HeroSectionProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = HERO_SLIDES[slideIdx];

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  const prevSlide = () =>
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section id="top" className="w-full bg-white">
      {/* Category Thumbnail Strip (Max Fashion style) */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 pt-4 pb-5">
        <div className="flex items-start justify-start md:justify-center gap-4 md:gap-7 overflow-x-auto no-scrollbar pb-1">
          {CATEGORY_THUMBS.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="group flex flex-col items-center gap-2 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d97724] rounded-md"
              >
                <div
                  className={`w-16 h-16 md:w-[70px] md:h-[70px] rounded-md overflow-hidden border transition-all duration-200 ${
                    isActive
                      ? 'border-[#d97724] ring-2 ring-[#d97724]/25'
                      : 'border-[#e7e7e4] group-hover:border-[#141414]'
                  }`}
                  style={{ backgroundColor: cat.accentBg }}
                >
                  <img
                    src={cat.image}
                    alt={cat.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    style={{ objectPosition: cat.objectPosition ?? '50% 20%' }}
                  />
                </div>
                <span
                  className={`text-xs font-medium whitespace-nowrap ${
                    isActive ? 'text-[#d97724] font-semibold' : 'text-[#2c2c2c]'
                  }`}
                >
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split-Banner Hero Carousel matching reference layout */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="relative w-full overflow-hidden rounded-lg bg-[#f6f6f4] border border-[#ebebea]">
          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch min-h-[380px] md:min-h-[460px]">
            {/* Left Copy Panel */}
            <div className="md:col-span-5 flex flex-col justify-center px-8 py-10 md:px-14 md:py-12 order-2 md:order-1">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#737373] mb-3">
                {slide.eyebrow}
              </p>
              <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-[#141414] leading-[0.98] [text-wrap:balance]">
                <span className="italic font-extrabold">{slide.headlineEmphasis}</span>{' '}
                <span className="font-semibold text-[#2d2d2d]">{slide.headlineRest}</span>
              </h1>
              <p className="mt-4 text-sm sm:text-[15px] text-[#4b4b4b] max-w-sm leading-relaxed">
                {slide.subtitle}
              </p>

              <div className="mt-5 inline-flex items-center self-start bg-[#1f1f1f] text-white text-xs font-bold tracking-wider px-3.5 py-2 rounded-sm tabular-nums">
                {slide.priceBadge}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectCategory(slide.targetCategory)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#141414] hover:bg-[#d97724] text-white text-xs font-semibold uppercase tracking-wider rounded-md transition-colors cursor-pointer"
                >
                  {slide.ctaLabel}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="#try-the-look"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-[#f0f0ec] text-[#141414] border border-[#d6d6d2] text-xs font-semibold uppercase tracking-wider rounded-md transition-colors"
                >
                  Try the Look
                </a>
              </div>
            </div>

            {/* Right Full-Bleed Fashion Image */}
            <div className="md:col-span-7 relative min-h-[280px] md:min-h-[460px] order-1 md:order-2 overflow-hidden bg-[#e7e5e0]">
              <img
                src={slide.image}
                alt={slide.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-500"
                style={{ objectPosition: slide.objectPosition ?? '50% 18%' }}
              />
            </div>
          </div>

          {/* Left / Right Circular Carousel Arrows */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous hero slide"
            className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white shadow-sm border border-[#e5e5e2] items-center justify-center text-[#141414] transition-transform active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next hero slide"
            className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white shadow-sm border border-[#e5e5e2] items-center justify-center text-[#141414] transition-transform active:scale-95 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dot Indicators */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white/80 backdrop-blur-sm px-2.5 py-1.5 rounded-full">
            {HERO_SLIDES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}: ${item.headlineEmphasis} ${item.headlineRest}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === slideIdx ? 'w-5 bg-[#141414]' : 'w-1.5 bg-[#9a9a95]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Slim Marquee Ticker Strip */}
      <div className="mt-6 w-full bg-[#141414] text-[#f5b46e] overflow-hidden py-2.5">
        <div className="flex w-max animate-marquee items-center gap-10 text-[11px] font-semibold tracking-[0.22em] whitespace-nowrap">
          {[
            'HEAVYWEIGHT HOODIES',
            '420 GSM FLEECE',
            'SUPIMA T-SHIRTS',
            'TAILORED OVERSHIRTS',
            'TRY THE LOOK',
            'COASTAL POLOS',
            'FREE SHIPPING OVER ₹999',
            'HEAVYWEIGHT HOODIES',
            '420 GSM FLEECE',
            'SUPIMA T-SHIRTS',
            'TAILORED OVERSHIRTS',
            'TRY THE LOOK',
            'COASTAL POLOS',
            'FREE SHIPPING OVER ₹999',
          ].map((label, i) => (
            <span key={`${label}-${i}`} className="inline-flex items-center gap-10">
              <span>{label}</span>
              <span aria-hidden="true" className="text-white/30">
                •
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Bestsellers Strip + Dark Elite Banner matching reference layout */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 mt-6 space-y-5">
        <button
          type="button"
          onClick={() => onSelectCategory('T-Shirts')}
          className="w-full rounded-lg bg-[#f3f2ef] hover:bg-[#eceae5] border border-[#e5e3dd] px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors cursor-pointer"
        >
          <div className="text-center sm:text-left">
            <p className="text-[11px] font-bold tracking-[0.26em] text-[#4b4b4b]">
              BESTSELLERS · HOODIES &amp; TEES
            </p>
            <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#b92929] leading-none mt-1">
              UP TO 30% OFF
            </p>
          </div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#141414]">
            Shop Daily Rotation
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </button>

        {/* Dark Membership Banner (reference: max elite block) */}
        <div className="rounded-lg bg-[#121212] text-white overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-8 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <p className="text-xs tracking-[0.16em] text-white/60 uppercase">
                  J4 Club Rewards
                </p>
                <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
                  Unlock Savings worth <span className="tabular-nums text-[#f5b46e]">₹1,000+</span>
                </h2>
                <p className="mt-2 inline-flex items-center gap-2 text-xs text-white/80">
                  <Truck className="w-4 h-4 text-[#f5b46e]" aria-hidden="true" />
                  Free priority delivery on every hoodie, tee &amp; shirt order
                </p>
              </div>
              <button
                type="button"
                onClick={() => onCopyPromo('ELITE300')}
                className="px-5 py-2.5 rounded-md bg-[#e6c08f] hover:bg-[#f0d0a5] text-[#141414] text-xs font-bold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Apply ELITE300
              </button>
            </div>
            <div className="md:col-span-4 bg-[#1c1c1c] p-6 sm:p-8 flex flex-col items-start md:items-center justify-center border-t md:border-t-0 md:border-l border-white/10">
              <span className="text-sm font-bold tracking-[0.2em] uppercase text-white/70">
                J4 elite
              </span>
              <div className="mt-2 flex items-baseline gap-3 tabular-nums">
                <span className="text-sm text-white/50 line-through">₹499</span>
                <span className="text-3xl font-extrabold text-white">₹249</span>
              </div>
              <span className="mt-1 text-[11px] text-white/60">
                ₹300 off orders above ₹1,999 · Code: ELITE300
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
