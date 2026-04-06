import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ShoppingBag,
  CreditCard,
  MapPin,
  User,
  CheckCircle,
  Minus,
  Plus,
  Trash2,
  Lock,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

type Step = 'details' | 'payment' | 'confirmation';

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  pickupTime: string;
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
};

const PICKUP_TIMES = [
  'ASAP (15–20 min)',
  'In 30 minutes',
  'In 45 minutes',
  'In 1 hour',
  'In 1.5 hours',
  'In 2 hours',
];

function formatCard(val: string) {
  return val
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim();
}

function formatExpiry(val: string) {
  const digits = val.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) return digits.slice(0, 2) + '/' + digits.slice(2);
  return digits;
}

export default function CheckoutPage() {
  const { items, totalItems, totalPrice, updateQuantity, removeItem, clearCart } = useCart();

  const [step, setStep] = useState<Step>('details');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    pickupTime: PICKUP_TIMES[0],
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const tax = totalPrice * 0.1025;
  const total = totalPrice + tax;

  function set(field: keyof FormData, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: '' }));
  }

  function validateDetails() {
    const e: Partial<FormData> = {};
    if (!form.firstName.trim()) e.firstName = 'Required';
    if (!form.lastName.trim()) e.lastName = 'Required';
    if (!form.email.includes('@')) e.email = 'Valid email required';
    return e;
  }

  function validatePayment() {
    const e: Partial<FormData> = {};
    if (!form.cardName.trim()) e.cardName = 'Required';
    if (form.cardNumber.replace(/\s/g, '').length < 16) e.cardNumber = 'Enter a valid 16-digit card number';
    if (form.expiry.length < 5) e.expiry = 'Enter MM/YY';
    if (form.cvv.length < 3) e.cvv = 'Enter 3–4 digits';
    return e;
  }

  function handleDetailsNext(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateDetails();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStep('payment');
  }

  function handlePaymentSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validatePayment();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('confirmation');
      clearCart();
    }, 1400);
  }

  const inputClass = (field: keyof FormData) =>
    `w-full bg-background border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 transition-colors ${
      errors[field] ? 'border-destructive' : 'border-border focus:border-primary'
    }`;

  if (items.length === 0 && step !== 'confirmation') {
    return (
      <>
        <title>Checkout — Brew & Co.</title>
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-5 text-center px-6 py-24">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
            <ShoppingBag size={28} className="text-muted-foreground" />
          </div>
          <div>
            <h1 className="font-heading text-2xl font-bold text-foreground">Your cart is empty</h1>
            <p className="text-muted-foreground text-sm mt-1">Add something from the menu before checking out.</p>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-medium px-6 py-3 rounded-full text-sm hover:bg-primary/90 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Menu
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <title>Checkout — Brew & Co.</title>
      <meta name="description" content="Complete your order at Brew & Co." />

      <div className="bg-background min-h-screen">
        {/* Page header */}
        <div className="border-b border-border bg-background">
          <div className="container mx-auto px-6 py-5 flex items-center justify-between">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
            >
              <ArrowLeft size={15} /> Back to Menu
            </Link>
            <h1 className="font-heading text-xl font-bold text-foreground">Checkout</h1>
            <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
              <Lock size={12} /> Secure
            </div>
          </div>
        </div>

        {/* Step indicator */}
        {step !== 'confirmation' && (
          <div className="border-b border-border bg-muted/40">
            <div className="container mx-auto px-6 py-3">
              <div className="flex items-center gap-2 text-xs font-medium max-w-xs">
                {(['details', 'payment'] as const).map((s, i) => (
                  <div key={s} className="flex items-center gap-2">
                    {i > 0 && <div className="w-8 h-px bg-border" />}
                    <div className={`flex items-center gap-1.5 ${step === s ? 'text-primary' : step === 'payment' && s === 'details' ? 'text-accent' : 'text-muted-foreground'}`}>
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${step === s ? 'bg-primary text-primary-foreground' : step === 'payment' && s === 'details' ? 'bg-accent text-white' : 'bg-border text-muted-foreground'}`}>
                        {step === 'payment' && s === 'details' ? '✓' : i + 1}
                      </span>
                      {s === 'details' ? 'Your Details' : 'Payment'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="container mx-auto px-6 py-10">
          {step === 'confirmation' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="max-w-lg mx-auto text-center py-16"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
                className="w-20 h-20 rounded-full bg-accent/15 flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle size={40} className="text-accent" />
              </motion.div>
              <h2 className="font-heading text-4xl font-bold text-foreground mb-3">Order placed!</h2>
              <p className="text-muted-foreground text-base leading-relaxed mb-2">
                Thanks, <span className="font-semibold text-foreground">{form.firstName}</span>! Your order is being prepared.
              </p>
              <p className="text-muted-foreground text-sm mb-8">
                Pickup time: <span className="font-semibold text-foreground">{form.pickupTime}</span>
                <br />A confirmation will be sent to <span className="font-semibold text-foreground">{form.email}</span>.
              </p>
              <div className="bg-card border border-border rounded-2xl p-6 text-left mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin size={15} className="text-primary" />
                  <span className="font-semibold text-sm text-foreground">Pickup at Brew & Co.</span>
                </div>
                <p className="text-muted-foreground text-sm">1204 Pike St, Seattle, WA 98101</p>
                <p className="text-muted-foreground text-sm">Mon–Fri 7am–9pm · Sat–Sun 8am–8pm</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  to="/menu"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold px-7 py-3.5 rounded-full hover:bg-primary/90 transition-colors text-sm"
                >
                  Order again
                </Link>
                <Link
                  to="/"
                  className="inline-flex items-center justify-center gap-2 border border-border text-foreground font-medium px-7 py-3.5 rounded-full hover:bg-muted transition-colors text-sm"
                >
                  Back to home
                </Link>
              </div>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-5xl mx-auto">

              {/* ── LEFT: Forms ── */}
              <div className="lg:col-span-3">
                <AnimatePresence mode="wait">
                  {step === 'details' && (
                    <motion.form
                      key="details"
                      onSubmit={handleDetailsNext}
                      initial="hidden"
                      animate="visible"
                      exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
                      variants={stagger}
                      noValidate
                    >
                      {/* Contact */}
                      <motion.div variants={fadeUp} className="mb-8">
                        <div className="flex items-center gap-2 mb-5">
                          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                            <User size={14} className="text-primary-foreground" />
                          </div>
                          <h2 className="font-heading text-xl font-bold text-foreground">Contact details</h2>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">
                              First name <span className="text-destructive">*</span>
                            </label>
                            <input
                              type="text"
                              placeholder="Maya"
                              value={form.firstName}
                              onChange={(e) => set('firstName', e.target.value)}
                              className={inputClass('firstName')}
                            />
                            {errors.firstName && <p className="text-destructive text-xs mt-1">{errors.firstName}</p>}
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">
                              Last name <span className="text-destructive">*</span>
                            </label>
                            <input
                              type="text"
                              placeholder="Rivera"
                              value={form.lastName}
                              onChange={(e) => set('lastName', e.target.value)}
                              className={inputClass('lastName')}
                            />
                            {errors.lastName && <p className="text-destructive text-xs mt-1">{errors.lastName}</p>}
                          </div>
                          <div className="col-span-2">
                            <label className="block text-sm font-medium text-foreground mb-1.5">
                              Email <span className="text-destructive">*</span>
                            </label>
                            <input
                              type="email"
                              placeholder="you@example.com"
                              value={form.email}
                              onChange={(e) => set('email', e.target.value)}
                              className={inputClass('email')}
                            />
                            {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
                          </div>
                          <div className="col-span-2">
                            <label className="block text-sm font-medium text-foreground mb-1.5">Phone (optional)</label>
                            <input
                              type="tel"
                              placeholder="(206) 555-0100"
                              value={form.phone}
                              onChange={(e) => set('phone', e.target.value)}
                              className={inputClass('phone')}
                            />
                          </div>
                        </div>
                      </motion.div>

                      {/* Pickup */}
                      <motion.div variants={fadeUp} className="mb-8">
                        <div className="flex items-center gap-2 mb-5">
                          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                            <MapPin size={14} className="text-primary-foreground" />
                          </div>
                          <h2 className="font-heading text-xl font-bold text-foreground">Pickup details</h2>
                        </div>
                        <div className="bg-muted rounded-xl p-4 flex items-start gap-3 mb-4">
                          <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
                          <div>
                            <p className="font-semibold text-sm text-foreground">Brew & Co. — Capitol Hill</p>
                            <p className="text-muted-foreground text-sm">1204 Pike St, Seattle, WA 98101</p>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-1.5">Pickup time</label>
                          <select
                            value={form.pickupTime}
                            onChange={(e) => set('pickupTime', e.target.value)}
                            className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-colors"
                          >
                            {PICKUP_TIMES.map((t) => (
                              <option key={t} value={t}>{t}</option>
                            ))}
                          </select>
                        </div>
                      </motion.div>

                      <motion.button
                        variants={fadeUp}
                        type="submit"
                        className="w-full bg-primary text-primary-foreground font-semibold py-4 rounded-full hover:bg-primary/90 transition-colors text-sm flex items-center justify-center gap-2"
                      >
                        Continue to Payment <CreditCard size={15} />
                      </motion.button>
                    </motion.form>
                  )}

                  {step === 'payment' && (
                    <motion.form
                      key="payment"
                      onSubmit={handlePaymentSubmit}
                      initial="hidden"
                      animate="visible"
                      exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
                      variants={stagger}
                      noValidate
                    >
                      <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
                        <button
                          type="button"
                          onClick={() => setStep('details')}
                          className="p-1.5 rounded-full hover:bg-muted transition-colors text-muted-foreground"
                        >
                          <ArrowLeft size={16} />
                        </button>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                            <CreditCard size={14} className="text-primary-foreground" />
                          </div>
                          <h2 className="font-heading text-xl font-bold text-foreground">Payment</h2>
                        </div>
                      </motion.div>

                      {/* Card details */}
                      <motion.div variants={fadeUp} className="flex flex-col gap-4 mb-6">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-1.5">
                            Name on card <span className="text-destructive">*</span>
                          </label>
                          <input
                            type="text"
                            placeholder="Maya Rivera"
                            value={form.cardName}
                            onChange={(e) => set('cardName', e.target.value)}
                            className={inputClass('cardName')}
                          />
                          {errors.cardName && <p className="text-destructive text-xs mt-1">{errors.cardName}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-1.5">
                            Card number <span className="text-destructive">*</span>
                          </label>
                          <input
                            type="text"
                            inputMode="numeric"
                            placeholder="1234 5678 9012 3456"
                            value={form.cardNumber}
                            onChange={(e) => set('cardNumber', formatCard(e.target.value))}
                            className={inputClass('cardNumber')}
                          />
                          {errors.cardNumber && <p className="text-destructive text-xs mt-1">{errors.cardNumber}</p>}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">
                              Expiry <span className="text-destructive">*</span>
                            </label>
                            <input
                              type="text"
                              inputMode="numeric"
                              placeholder="MM/YY"
                              value={form.expiry}
                              onChange={(e) => set('expiry', formatExpiry(e.target.value))}
                              className={inputClass('expiry')}
                            />
                            {errors.expiry && <p className="text-destructive text-xs mt-1">{errors.expiry}</p>}
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">
                              CVV <span className="text-destructive">*</span>
                            </label>
                            <input
                              type="text"
                              inputMode="numeric"
                              placeholder="123"
                              maxLength={4}
                              value={form.cvv}
                              onChange={(e) => set('cvv', e.target.value.replace(/\D/g, '').slice(0, 4))}
                              className={inputClass('cvv')}
                            />
                            {errors.cvv && <p className="text-destructive text-xs mt-1">{errors.cvv}</p>}
                          </div>
                        </div>
                      </motion.div>

                      {/* Security note */}
                      <motion.div
                        variants={fadeUp}
                        className="flex items-center gap-2 text-muted-foreground text-xs bg-muted rounded-xl px-4 py-3 mb-6"
                      >
                        <Lock size={12} className="shrink-0" />
                        Your payment info is encrypted and never stored on our servers.
                      </motion.div>

                      <motion.button
                        variants={fadeUp}
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary text-primary-foreground font-semibold py-4 rounded-full hover:bg-primary/90 transition-colors text-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {loading ? (
                          <>
                            <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            Place Order · ${total.toFixed(2)} <CheckCircle size={15} />
                          </>
                        )}
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              {/* ── RIGHT: Order summary ── */}
              <div className="lg:col-span-2">
                <div className="bg-card border border-border rounded-2xl p-6 sticky top-28">
                  <h2 className="font-heading text-lg font-bold text-card-foreground mb-5 flex items-center gap-2">
                    <ShoppingBag size={17} className="text-primary" />
                    Your Order
                    <span className="ml-auto text-sm font-normal text-muted-foreground">
                      {totalItems} item{totalItems !== 1 ? 's' : ''}
                    </span>
                  </h2>

                  {/* Items */}
                  <ul className="flex flex-col gap-3 mb-5">
                    <AnimatePresence initial={false}>
                      {items.map((item) => (
                        <motion.li
                          key={item.id}
                          layout
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 20, transition: { duration: 0.18 } }}
                          className="flex gap-3 items-center"
                        >
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-card-foreground truncate">{item.name}</p>
                            <p className="text-primary text-sm font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                          </div>
                          {/* Qty */}
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-6 h-6 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="text-xs font-semibold w-4 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                            >
                              <Plus size={10} />
                            </button>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="ml-1 text-muted-foreground hover:text-destructive transition-colors"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>

                  {/* Totals */}
                  <div className="border-t border-border pt-4 flex flex-col gap-2 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Subtotal</span>
                      <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Tax (10.25%)</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Pickup fee</span>
                      <span className="text-accent font-medium">Free</span>
                    </div>
                    <div className="flex justify-between font-bold text-foreground text-base border-t border-border pt-3 mt-1">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Pickup reminder */}
                  <div className="mt-5 bg-muted rounded-xl px-4 py-3 flex items-start gap-2 text-xs text-muted-foreground">
                    <MapPin size={12} className="text-primary mt-0.5 shrink-0" />
                    <span>In-store pickup only · 1204 Pike St, Seattle</span>
                  </div>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </>
  );
}
