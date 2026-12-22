import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ASSETS, STYLE_REELS, type StyleReel } from '../data/catalog';

interface StyleReelsSectionProps {
  onPurchaseCollection: () => void;
  onInspectProductId: (productId: string) => void;
}

export function StyleReelsSection({
  onPurchaseCollection,
  onInspectProductId,
}: StyleReelsSectionProps) {
  const [soundOn, setSoundOn] = useState(false);
  const [activeReelIdx, setActiveReelIdx] = useState(2);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fullscreenReel, setFullscreenReel] = useState<StyleReel | null>(null);

  const count = STYLE_REELS.length;
  const activeReel = STYLE_REELS[activeReelIdx];

  useEffect(() => {
    if (isPaused || fullscreenReel) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveReelIdx((idx) => (idx + 1) % count);
          return 0;
        }
        return prev + 2;
      });
    }, 120);
    return () => window.clearInterval(timer);
  }, [isPaused, fullscreenReel, count]);

  const prevReel = () => {
    setActiveReelIdx((i) => (i - 1 + count) % count);
    setProgress(0);
  };
  const nextReel = () => {
    setActiveReelIdx((i) => (i + 1) % count);
    setProgress(0);
  };

  const getOffset = (idx: number) => {
    let diff = idx - activeReelIdx;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  const leftColImages = [ASSETS.catHoodie, ASSETS.catTshirt, ASSETS.catShirt, ASSETS.bannerPolo];
  const rightColImages = [ASSETS.bannerParty, ASSETS.heroHoodie, ASSETS.catHoodie, ASSETS.catTshirt];

  return (
    <div className="w-full space-y-16 md:space-y-20 mt-16 md:mt-20">
      {/* The Lookbook Film (16:9 framed film + opposite-scrolling lifestyle columns) */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-6" aria-labelledby="lookbook-film-heading">
        <div className="text-center mb-8">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#737373] uppercase mb-1">
            The Lookbook Film
          </p>
          <h2
            id="lookbook-film-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-[#5a1f20] via-[#b85f14] to-[#d97724] bg-clip-text text-transparent"
          >
            Feel the heavyweight drape.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Left scrolling column */}
          <div className="hidden lg:block lg:col-span-2 relative h-[360px] overflow-hidden">
            <div className="flex flex-col gap-3 animate-column-up">
              {[...leftColImages, ...leftColImages].map((img, i) => (
                <div key={`l-${i}`} className="aspect-[3/4] rounded-lg overflow-hidden bg-[#f4f4f2]">
                  <img
                    src={img}
                    alt="Menswear lifestyle frame"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
          </div>

          {/* Center 16:9 Framed Film */}
          <div className="lg:col-span-8 relative p-2 sm:p-3 rounded-xl border border-[#d6b385]/70 bg-white">
            {/* Corner brackets */}
            <span aria-hidden="true" className="absolute -top-px -left-px w-5 h-5 border-t-2 border-l-2 border-[#b85f14] rounded-tl-xl" />
            <span aria-hidden="true" className="absolute -top-px -right-px w-5 h-5 border-t-2 border-r-2 border-[#b85f14] rounded-tr-xl" />
            <span aria-hidden="true" className="absolute -bottom-px -left-px w-5 h-5 border-b-2 border-l-2 border-[#b85f14] rounded-bl-xl" />
            <span aria-hidden="true" className="absolute -bottom-px -right-px w-5 h-5 border-b-2 border-r-2 border-[#b85f14] rounded-br-xl" />

            <div className="relative aspect-video rounded-lg overflow-hidden bg-[#141414]">
              <img
                src={ASSETS.heroHoodie}
                alt="J4 Winter Collection campaign film preview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[50%_20%] transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/15" />

              {/* Center Play Button */}
              <button
                type="button"
                onClick={() => setFullscreenReel(activeReel)}
                aria-label="Play J4 campaign film"
                className="absolute inset-0 flex items-center justify-center group cursor-pointer"
              >
                <span className="w-16 h-16 rounded-full bg-white/95 group-hover:bg-[#d97724] group-hover:text-white text-[#141414] flex items-center justify-center shadow-lg transition-colors">
                  <Play className="w-6 h-6 ml-0.5 fill-current" />
                </span>
              </button>

              {/* Sound toggle pill */}
              <button
                type="button"
                onClick={() => setSoundOn((s) => !s)}
                aria-label={soundOn ? 'Mute film audio' : 'Unmute film audio'}
                className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/65 hover:bg-black/85 text-white text-[11px] font-semibold backdrop-blur-sm transition-colors cursor-pointer"
              >
                {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                {soundOn ? 'Sound on' : 'Sound off'}
              </button>

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white pointer-events-none">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#f5b46e] font-semibold">
                    Autumn / Winter Campaign · 1:42
                  </p>
                  <p className="text-lg sm:text-xl font-bold">
                    Hoodies, Tees &amp; Structured Overshirts
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right scrolling column */}
          <div className="hidden lg:block lg:col-span-2 relative h-[360px] overflow-hidden">
            <div className="flex flex-col gap-3 animate-column-down">
              {[...rightColImages, ...rightColImages].map((img, i) => (
                <div key={`r-${i}`} className="aspect-[3/4] rounded-lg overflow-hidden bg-[#f4f4f2]">
                  <img
                    src={img}
                    alt="Menswear editorial frame"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={onPurchaseCollection}
            className="px-7 py-3 rounded-md bg-[#6b202c] hover:bg-[#141414] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Purchase the Collection
          </button>
        </div>
      </section>

      {/* Style, in Motion — 3D curved arc of 5 vertical reels */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-6" aria-labelledby="reels-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#737373] uppercase mb-1">
              The Style Reels
            </p>
            <h2 id="reels-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141414]">
              Fit, in motion.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevReel}
              aria-label="Previous reel"
              className="w-9 h-9 rounded-full border border-[#d6d6d2] hover:border-[#141414] flex items-center justify-center text-[#141414] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume reel rotation' : 'Pause reel rotation'}
              className="w-9 h-9 rounded-full border border-[#d6d6d2] hover:border-[#141414] flex items-center justify-center text-[#141414] cursor-pointer"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={nextReel}
              aria-label="Next reel"
              className="w-9 h-9 rounded-full border border-[#d6d6d2] hover:border-[#141414] flex items-center justify-center text-[#141414] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative h-[430px] sm:h-[460px] flex items-center justify-center overflow-hidden">
          {STYLE_REELS.map((reel, idx) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const translateX = offset * 205;
            const rotateY = -offset * 16;
            const scale = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.7;
            const opacity = isCenter ? 1 : absOffset === 1 ? 0.72 : 0.42;

            return (
              <div
                key={reel.id}
                onClick={() => {
                  if (isCenter) setFullscreenReel(reel);
                  else {
                    setActiveReelIdx(idx);
                    setProgress(0);
                  }
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (isCenter) setFullscreenReel(reel);
                    else {
                      setActiveReelIdx(idx);
                      setProgress(0);
                    }
                  }
                }}
                aria-label={`${reel.title} reel (${reel.duration})`}
                className={`absolute w-[235px] sm:w-[255px] aspect-[9/15] rounded-2xl overflow-hidden bg-[#141414] transition-all duration-500 ease-out cursor-pointer ${
                  isCenter ? 'ring-2 ring-[#d97724] shadow-2xl' : 'shadow-md'
                }`}
                style={{
                  transform: `perspective(1000px) translateX(${translateX}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex: 30 - absOffset * 10,
                }}
              >
                <img
                  src={reel.image}
                  alt={reel.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: reel.objectPosition ?? '50% 18%' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35" />

                {/* Top Meta */}
                <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between text-[11px] font-semibold text-white/90 tabular-nums">
                  <span>Reel {reel.number}</span>
                  <span>{reel.duration}</span>
                </div>

                {/* Center Play button on active card */}
                {isCenter && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="w-12 h-12 rounded-full bg-white/90 text-[#141414] flex items-center justify-center shadow-lg">
                      <Play className="w-5 h-5 ml-0.5 fill-current" />
                    </span>
                  </div>
                )}

                {/* Bottom Caption */}
                <div className="absolute bottom-3.5 inset-x-3.5 text-white">
                  <p className="text-[10px] font-bold tracking-[0.18em] text-[#f5b46e]">
                    {reel.fabric}
                  </p>
                  <p className="text-sm font-bold leading-snug mt-0.5">{reel.title}</p>
                  <p className="text-[11px] text-white/75 mt-0.5">{reel.location}</p>

                  {isCenter && (
                    <div className="mt-2.5 h-1 w-full bg-white/25 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#e6b368] transition-all duration-100"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Fullscreen Reel Modal */}
      {fullscreenReel && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={fullscreenReel.title}
          onClick={() => setFullscreenReel(null)}
        >
          <div
            className="relative w-full max-w-sm aspect-[9/16] max-h-[88vh] rounded-2xl overflow-hidden bg-[#111111] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={fullscreenReel.image}
              alt={fullscreenReel.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              style={{ objectPosition: fullscreenReel.objectPosition ?? '50% 18%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/45" />

            <button
              type="button"
              onClick={() => setFullscreenReel(null)}
              aria-label="Close fullscreen reel"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              aria-label={soundOn ? 'Mute reel' : 'Unmute reel'}
              className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 text-white text-xs font-semibold cursor-pointer"
            >
              {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              {soundOn ? 'Audio On' : 'Muted'}
            </button>

            <div className="absolute bottom-5 inset-x-5 text-white">
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#f5b46e]">
                {fullscreenReel.fabric} · {fullscreenReel.location}
              </p>
              <h3 className="text-xl font-bold mt-1">{fullscreenReel.title}</h3>
              <p className="text-xs text-white/80 mt-1.5 leading-relaxed">
                {fullscreenReel.description}
              </p>
              <button
                type="button"
                onClick={() => {
                  const id = fullscreenReel.linkedProductId;
                  setFullscreenReel(null);
                  onInspectProductId(id);
                }}
                className="mt-4 w-full py-3 rounded-md bg-white hover:bg-[#d97724] hover:text-white text-[#141414] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Shop This Piece
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
