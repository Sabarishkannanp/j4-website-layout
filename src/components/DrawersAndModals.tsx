import { useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { STORE_LOCATIONS } from '../data/catalog';
import {
  calculateCartTotals,
  formatINR,
  type CartItem,
  type ProductItem,
} from '../utils/storeLogic';

/* ---------------- BASKET / CART DRAWER ---------------- */
interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  promoCode: string;
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onApplyPromo: (code: string) => void;
  onOrderComplete: () => void;
}

export function CartDrawer({
  open,
  items,
  promoCode,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onApplyPromo,
  onOrderComplete,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState(promoCode);
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [orderRef, setOrderRef] = useState('');

  if (!open) return null;

  const totals = calculateCartTotals(items, promoCode);

  const handleClose = () => {
    if (step === 'confirmed') setStep('cart');
    onClose();
  };

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onApplyPromo(promoInput.trim().toUpperCase());
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      setFormError('Please fill in your name, phone number, and delivery address.');
      return;
    }
    setFormError(null);
    setOrderRef(`NM-${Math.floor(100000 + Math.random() * 899999)}`);
    setStep('confirmed');
    onOrderComplete();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md h-full bg-white shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#ebebea] flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#141414]">
              {step === 'cart'
                ? `Shopping Bag (${totals.itemCount})`
                : step === 'checkout'
                ? 'Delivery Details'
                : 'Order Confirmed'}
            </h2>
            {step === 'cart' && totals.subtotal > 0 && totals.shipping > 0 && (
              <p className="text-[11px] text-[#b85f14] tabular-nums">
                Add {formatINR(999 - totals.subtotal)} more for free shipping
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-full hover:bg-[#f4f4f2] flex items-center justify-center text-[#141414] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#1d4732]/10 text-[#1d4732] flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[#141414]">Thank you for your order!</h3>
              <p className="text-sm text-[#5c5c5c]">
                Order <strong className="text-[#141414] tabular-nums">{orderRef}</strong> is confirmed
                and being prepared for dispatch.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-4 px-6 py-3 bg-[#141414] text-white text-xs font-bold uppercase tracking-wider rounded-md cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="checkout-form" onSubmit={handleCheckout} className="space-y-4">
              <div>
                <label htmlFor="chk-name" className="block text-xs font-semibold text-[#141414] mb-1">
                  Full Name
                </label>
                <input
                  id="chk-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Arjun Sundaram"
                  className="w-full h-10 px-3.5 rounded-md bg-[#f4f4f2] text-sm focus:outline-none focus:ring-2 focus:ring-[#141414]"
                />
              </div>
              <div>
                <label htmlFor="chk-phone" className="block text-xs font-semibold text-[#141414] mb-1">
                  Phone Number
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+91 98400 00000"
                  className="w-full h-10 px-3.5 rounded-md bg-[#f4f4f2] text-sm focus:outline-none focus:ring-2 focus:ring-[#141414]"
                />
              </div>
              <div>
                <label htmlFor="chk-addr" className="block text-xs font-semibold text-[#141414] mb-1">
                  Delivery Address &amp; Pincode
                </label>
                <textarea
                  id="chk-addr"
                  rows={3}
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="Flat, Street, Landmark, City - Pincode"
                  className="w-full p-3.5 rounded-md bg-[#f4f4f2] text-sm focus:outline-none focus:ring-2 focus:ring-[#141414]"
                />
              </div>
              {formError && <p className="text-xs font-semibold text-[#b92929]">{formError}</p>}
              <div className="pt-2 text-xs text-[#666666]">
                Payment method: <strong>Cash on Delivery / UPI on Delivery</strong>
              </div>
            </form>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingBag className="w-10 h-10 mx-auto text-[#c4c4bf]" />
              <p className="mt-4 text-base font-semibold text-[#141414]">Your bag is empty</p>
              <p className="mt-1 text-sm text-[#666666]">
                Explore hoodies, t-shirts, and tailored overshirts to fill your rotation.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 px-6 py-2.5 bg-[#141414] text-white text-xs font-semibold uppercase tracking-wider rounded-md cursor-pointer"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item, idx) => (
                <div
                  key={`${item.productId}-${item.size}-${item.color}-${idx}`}
                  className="flex gap-3.5 pb-4 border-b border-[#f0f0ed]"
                >
                  <div className="w-16 h-20 rounded-md overflow-hidden bg-[#f4f4f2] shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#141414] truncate">{item.name}</p>
                    <p className="text-[11px] text-[#666666] mt-0.5">
                      {item.color} · Size {item.size}
                    </p>
                    <p className="text-sm font-bold text-[#141414] tabular-nums mt-1">
                      {formatINR(item.price * item.quantity)}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#d6d6d2] rounded-md">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(idx, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center hover:bg-[#f4f4f2] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(idx, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center hover:bg-[#f4f4f2] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(idx)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#888888] hover:text-[#b92929] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo code input */}
              <form onSubmit={handlePromoSubmit} className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (ELITE300 / LOOK10)"
                  aria-label="Promo code"
                  className="flex-1 h-9 px-3 rounded-md bg-[#f4f4f2] text-xs uppercase focus:outline-none focus:ring-2 focus:ring-[#d97724]"
                />
                <button
                  type="submit"
                  className="px-4 h-9 rounded-md border border-[#141414] text-xs font-semibold text-[#141414] hover:bg-[#141414] hover:text-white transition-colors cursor-pointer"
                >
                  Apply
                </button>
              </form>
              {totals.discountLabel && (
                <p className="text-xs font-semibold text-[#1d4732]">
                  Applied {totals.discountLabel}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer totals */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="p-6 border-t border-[#ebebea] bg-[#fafaf8] space-y-2 text-xs">
            <div className="flex justify-between text-[#5c5c5c]">
              <span>Subtotal</span>
              <span className="tabular-nums font-medium">{formatINR(totals.subtotal)}</span>
            </div>
            {totals.discount > 0 && (
              <div className="flex justify-between text-[#1d4732] font-semibold">
                <span>Discount</span>
                <span className="tabular-nums">−{formatINR(totals.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#5c5c5c]">
              <span>Shipping</span>
              <span className="tabular-nums font-medium">
                {totals.shipping === 0 ? 'FREE' : formatINR(totals.shipping)}
              </span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-[#141414] pt-2 border-t border-[#e5e5e1]">
              <span>Total</span>
              <span className="tabular-nums">{formatINR(totals.total)}</span>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full mt-3 py-3.5 rounded-md bg-[#141414] hover:bg-[#d97724] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>
            ) : (
              <div className="flex gap-2 mt-3">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="px-4 py-3.5 rounded-md border border-[#d6d6d2] text-xs font-semibold text-[#141414] cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 py-3.5 rounded-md bg-[#d97724] hover:bg-[#b85f14] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Place Order · {formatINR(totals.total)}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- WISHLIST DRAWER ---------------- */
interface WishlistDrawerProps {
  open: boolean;
  products: ProductItem[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onMoveToBag: (product: ProductItem) => void;
}

export function WishlistDrawer({
  open,
  products,
  onClose,
  onRemove,
  onMoveToBag,
}: WishlistDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-white shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#ebebea] flex items-center justify-between">
          <h2 className="text-base font-bold text-[#141414]">
            Saved Items ({products.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 rounded-full hover:bg-[#f4f4f2] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {products.length === 0 ? (
            <p className="py-16 text-center text-sm text-[#666666]">
              No saved items yet. Tap the heart on any hoodie, t-shirt, or shirt to bookmark it.
            </p>
          ) : (
            <div className="space-y-4">
              {products.map((product) => (
                <div key={product.id} className="flex gap-3.5 pb-4 border-b border-[#f0f0ed]">
                  <div className="w-16 h-20 rounded-md overflow-hidden bg-[#f4f4f2] shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#141414] truncate">{product.name}</p>
                    <p className="text-xs text-[#666666]">{product.category} · {product.gsmOrWeight}</p>
                    <p className="text-sm font-bold text-[#141414] tabular-nums mt-1">
                      {formatINR(product.price)}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onMoveToBag(product)}
                        className="px-3 py-1.5 bg-[#141414] hover:bg-[#d97724] text-white text-[11px] font-semibold rounded-md transition-colors cursor-pointer"
                      >
                        Move to Bag
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        className="text-[11px] text-[#737373] hover:text-[#b92929] cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- STORE LOCATOR MODAL ---------------- */
export function StoreLocatorModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Store Locator"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl p-6 shadow-2xl border border-[#e7e7e4]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#ebebea]">
          <h2 className="text-lg font-bold text-[#141414]">Visit J4 Studios</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close store locator"
            className="w-8 h-8 rounded-full hover:bg-[#f4f4f2] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="mt-4 space-y-3">
          {STORE_LOCATIONS.map((loc) => (
            <div key={loc.name} className="p-4 rounded-xl bg-[#f6f6f4] border border-[#e8e8e4]">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-[#141414] inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#d97724]" aria-hidden="true" />
                  {loc.city} — {loc.name}
                </p>
              </div>
              <p className="mt-1 text-xs text-[#555555]">{loc.address}</p>
              <p className="mt-1.5 text-[11px] text-[#737373] tabular-nums">
                {loc.hours} · {loc.phone}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- SIGN IN MODAL ---------------- */
export function AccountModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Sign in to J4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm bg-white rounded-2xl p-6 shadow-2xl border border-[#e7e7e4]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[#141414]">Sign in / Join Club</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="w-8 h-8 rounded-full hover:bg-[#f4f4f2] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {sent ? (
          <div className="py-4 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 mx-auto text-[#1d4732]" />
            <p className="text-sm font-semibold text-[#141414]">Demo mode: OTP notice skipped</p>
            <p className="text-xs text-[#666666]">
              Your shopping bag and wishlist stay saved automatically in this browser.
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                onClose();
              }}
              className="mt-2 px-5 py-2.5 bg-[#141414] text-white text-xs font-semibold rounded-md cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (phone.trim()) setSent(true);
            }}
            className="space-y-4"
          >
            <p className="text-xs text-[#666666]">
              Use code <strong className="text-[#141414]">ELITE300</strong> at checkout to unlock
              ₹300 off orders above ₹1,999.
            </p>
            <div>
              <label htmlFor="acct-phone" className="block text-xs font-semibold text-[#141414] mb-1">
                Email or Mobile Number
              </label>
              <input
                id="acct-phone"
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="you@example.com"
                className="w-full h-10 px-3.5 rounded-md bg-[#f4f4f2] text-sm focus:outline-none focus:ring-2 focus:ring-[#d97724]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-md bg-[#d97724] hover:bg-[#b85f14] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Continue
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
