import { useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  Gift,
  HelpCircle,
  Mail,
  Phone,
} from 'lucide-react';
import { EXPLORE_CATEGORIES } from '../data/catalog';
import { validateNewsletterEmail, type ProductCategory } from '../utils/storeLogic';

interface ExploreAndFooterProps {
  onSelectCategory: (cat: ProductCategory) => void;
  onOpenStores: () => void;
  onOpenGiftToast: () => void;
}

export function ExploreAndFooter({
  onSelectCategory,
  onOpenStores,
  onOpenGiftToast,
}: ExploreAndFooterProps) {
  const [catOffset, setCatOffset] = useState(0);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const visibleCategories = [
    ...EXPLORE_CATEGORIES.slice(catOffset),
    ...EXPLORE_CATEGORIES.slice(0, catOffset),
  ].slice(0, 4);

  const shiftCategories = () =>
    setCatOffset((prev) => (prev + 1) % EXPLORE_CATEGORIES.length);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateNewsletterEmail(email);
    if (!check.valid) {
      setEmailError(check.error);
      setSubscribed(false);
      return;
    }
    setEmailError(null);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="w-full mt-16 md:mt-20">
      {/* Explore Categories 4-up portrait row — faithful to reference screenshot */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-6" aria-labelledby="explore-categories-heading">
        <div className="flex items-center justify-between mb-6">
          <h2 id="explore-categories-heading" className="text-xl sm:text-2xl font-bold text-[#141414]">
            Explore Categories
          </h2>
          <button
            type="button"
            onClick={shiftCategories}
            aria-label="Show next category"
            className="w-9 h-9 rounded-full border border-[#d6d6d2] hover:border-[#141414] flex items-center justify-center text-[#141414] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleCategories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectCategory(item.category)}
              className="group relative aspect-[3/4] rounded-lg overflow-hidden bg-[#f2f2ef] border border-[#e9e9e5] text-center cursor-pointer"
            >
              <img
                src={item.image}
                alt={`Browse men's ${item.label.toLowerCase()}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ objectPosition: item.objectPosition ?? '50% 18%' }}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white via-white/95 to-transparent pt-10 pb-3.5 px-3">
                <span className="text-xs sm:text-sm font-bold tracking-[0.14em] text-[#141414]">
                  {item.label}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Gift Fashion Banner matching reference */}
        <div
          id="gift-fashion"
          className="mt-10 rounded-lg bg-gradient-to-r from-[#f7f2eb] via-[#f2e8da] to-[#ebe0cf] border border-[#e5d9c5] px-6 sm:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-5"
        >
          <div>
            <p className="text-lg sm:text-xl font-bold text-[#141414]">
              Gift Fashion. <span className="text-[#5c5c5c] font-semibold">Not Guesswork.</span>
            </p>
            <p className="text-xs sm:text-sm text-[#5c5c5c] mt-1">
              Send a J4 Gift Card in minutes. Instant email delivery, zero guesswork.
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <div className="text-right">
              <p className="text-[11px] font-bold tracking-wider uppercase text-[#737373]">
                Get Instant
              </p>
              <p className="text-xl font-extrabold text-[#b92929] leading-none tabular-nums">
                8% OFF*
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenGiftToast}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#141414] hover:bg-[#d97724] text-white text-xs font-semibold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <Gift className="w-3.5 h-3.5" aria-hidden="true" />
              Gift Cards
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter & App Download Row */}
      <section className="border-t border-[#ebebea] mt-14 pt-12 pb-12 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-7">
            <h3 className="text-xl font-bold text-[#141414]">Subscribe to our awesome emails.</h3>
            <p className="text-sm text-[#666666] mt-1">
              Get early access to new hoodie drops, graphic tee releases &amp; member pricing.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="mt-4 flex flex-col sm:flex-row gap-2 max-w-lg">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(null);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Please enter an email address"
                className="flex-1 h-11 px-4 bg-[#f4f4f2] text-sm text-[#141414] rounded-md border border-transparent focus:border-[#141414] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                className="h-11 px-7 bg-[#141414] hover:bg-[#d97724] text-white text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                Subscribe
              </button>
            </form>
            {emailError && (
              <p className="mt-2 text-xs font-medium text-[#b92929]" role="alert">
                {emailError}
              </p>
            )}
            {subscribed && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1d4732]" role="status">
                <CheckCircle2 className="w-4 h-4" />
                Subscribed! Watch your inbox for our next drop.
              </p>
            )}
          </div>

          <div className="md:col-span-5 md:pl-8">
            <h3 className="text-xl font-bold text-[#141414]">Shop in person or online.</h3>
            <p className="text-sm text-[#666666] mt-1">
              Visit any flagship studio for complimentary fit checks and alterations.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenStores}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#141414] hover:bg-[#d97724] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
              >
                Find Nearest Store
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <a
                href="#the-rack"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#d6d6d2] hover:border-[#141414] text-[#141414] text-xs font-semibold rounded-md transition-colors"
              >
                Browse the Rail
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Column Retail Footer */}
      <footer id="footer-help" className="border-t border-[#ebebea] bg-[#fafaf8] pt-12 pb-10">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-xs">
            <div>
              <h4 className="font-bold text-[#141414] mb-3">Hoodies</h4>
              <ul className="space-y-2 text-[#5c5c5c]">
                {['Pullover Fleece', 'Heavy Zip Hoodies', 'Half-Zip Sweatshirts', 'Oversized Fits'].map(
                  (item) => (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => onSelectCategory('Hoodies')}
                        className="hover:text-[#141414] cursor-pointer"
                      >
                        {item}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-[#141414] mb-3">T-Shirts</h4>
              <ul className="space-y-2 text-[#5c5c5c]">
                {['Supima Crew Necks', 'Ringer Tees', 'Heavyweight Core', 'Relaxed Drop Shoulder'].map(
                  (item) => (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => onSelectCategory('T-Shirts')}
                        className="hover:text-[#141414] cursor-pointer"
                      >
                        {item}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-[#141414] mb-3">Shirts &amp; Polos</h4>
              <ul className="space-y-2 text-[#5c5c5c]">
                {['Twill Overshirts', 'Evening Shirts', 'Coastal Knit Polos', 'Textured Pique'].map(
                  (item) => (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => onSelectCategory('Shirts')}
                        className="hover:text-[#141414] cursor-pointer"
                      >
                        {item}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-[#141414] mb-3">Explore</h4>
              <ul className="space-y-2 text-[#5c5c5c]">
                <li>
                  <a href="#try-the-look" className="hover:text-[#141414]">
                    Try the Look
                  </a>
                </li>
                <li>
                  <a href="#the-rack" className="hover:text-[#141414]">
                    Interactive Rack
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenStores}
                    className="hover:text-[#141414] cursor-pointer"
                  >
                    Store Locator
                  </button>
                </li>
                <li>
                  <a href="#gift-fashion" className="hover:text-[#141414]">
                    Gift Cards
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-[#141414] mb-3">Help</h4>
              <ul className="space-y-2 text-[#5c5c5c]">
                <li>Shipping &amp; Delivery</li>
                <li>30-Day Returns</li>
                <li>Size Guide (36–44)</li>
                <li>Care Instructions</li>
              </ul>
            </div>
          </div>

          {/* Contact Strip matching screenshot */}
          <div className="mt-10 pt-8 border-t border-[#e7e7e4] grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-white border border-[#e0e0dc] flex items-center justify-center text-[#141414]">
                <Phone className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[#737373]">Talk to us</p>
                <p className="font-semibold text-[#141414] tabular-nums">1800-123-4488</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-white border border-[#e0e0dc] flex items-center justify-center text-[#141414]">
                <HelpCircle className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[#737373]">Helpcentre</p>
                <p className="font-semibold text-[#141414]">help.j4men.in</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-white border border-[#e0e0dc] flex items-center justify-center text-[#141414]">
                <Mail className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[#737373]">Write to us</p>
                <p className="font-semibold text-[#141414]">care@j4men.in</p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#e7e7e4] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-[#737373]">
            <div className="flex items-center gap-3">
              <img
                src="./assets/aistudio/image_6fd12e53.png"
                alt="J4 Since 2015"
                className="h-7 w-auto object-contain"
              />
              <span>© 2026 J4 Men Retail Pvt. Ltd.</span>
            </div>
            <span>Terms &amp; Conditions · Privacy Policy · Returns</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
