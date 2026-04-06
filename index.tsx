import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Quote, ChevronDown, Wifi, Clock, MapPin } from 'lucide-react';
import NewsletterSignup from '@/components/NewsletterSignup';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
};

const featuredItems = [
  {
    title: 'Signature Latte',
    description: 'Velvety espresso with steamed whole milk and a hint of house-made vanilla syrup.',
    price: '$5.50',
    tag: 'Fan Favorite',
    image: '/airo-assets/images/pages/home/featured-latte',
  },
  {
    title: 'Avocado Toast',
    description: 'Smashed avocado on toasted sourdough with chili flakes, lemon, and microgreens.',
    price: '$9.00',
    tag: 'Fresh Daily',
    image: '/airo-assets/images/pages/home/featured-pastry',
  },
  {
    title: 'Cold Brew',
    description: 'Slow-steeped for 18 hours. Smooth, bold, and served over ice — no bitterness.',
    price: '$5.00',
    tag: 'All Day',
    image: '/airo-assets/images/pages/home/featured-cold-brew',
  },
];

const testimonials = [
  {
    quote: "Brew & Co. is basically my second home. The wifi is fast, the coffee is incredible, and the vibe just makes you want to stay.",
    name: 'Maya R.',
    role: 'UW Student',
    initials: 'MR',
  },
  {
    quote: "I've tried every café in Capitol Hill. Nothing beats the atmosphere here — warm, quiet, and the lattes are perfect every single time.",
    name: 'James T.',
    role: 'Freelance Designer',
    initials: 'JT',
  },
  {
    quote: "The avocado toast and cold brew combo is my daily ritual. The staff remembers my order. That means everything.",
    name: 'Sofia L.',
    role: 'Graduate Student',
    initials: 'SL',
  },
];

const stats = [
  { value: '5+', label: 'Years in Seattle' },
  { value: '2,000+', label: 'Loyalty Members' },
  { value: '21', label: 'Menu Items' },
  { value: '7 days', label: 'Open Every Week' },
];

const perks = [
  { icon: Wifi, label: 'Free Fast Wi-Fi' },
  { icon: Clock, label: 'Open 7 Days' },
  { icon: MapPin, label: 'Capitol Hill, Seattle' },
];

export default function HomePage() {
  return (
    <>
      <title>Brew & Co. — Your Favorite Study Spot in Seattle</title>
      <meta
        name="description"
        content="Brew & Co. is a cozy, student-friendly café in Seattle serving specialty coffee, fresh pastries, and cold drinks. Come study, relax, and connect."
      />

      {/* ── HERO ── */}
      <section className="relative h-[94vh] min-h-[620px] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url('/airo-assets/images/pages/home/hero')` }}
        />
        {/* Layered gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A0D06]/90 via-[#2C1A0E]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A0D06]/60 via-transparent to-transparent" />

        <div className="relative container mx-auto px-6">
          <motion.div
            className="max-w-2xl"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            {/* Pill badge */}
            <motion.div variants={fadeUp} className="mb-6">
              <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-medium tracking-widest uppercase px-4 py-2 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                Seattle, WA — Est. 2019
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-heading text-5xl md:text-[4.5rem] lg:text-[5.5rem] font-bold text-white leading-[1.02] mb-6"
            >
              Your favorite<br />
              <em className="not-italic text-secondary">study spot</em><br />
              in Seattle.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-white/70 text-lg md:text-xl leading-relaxed mb-8 max-w-lg"
            >
              Specialty coffee, fresh food, and a warm corner to call your own. Whether you're grinding through finals or catching up with friends — we've got you.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mb-12">
              <Link
                to="/menu"
                className="bg-secondary text-primary font-semibold px-7 py-3.5 rounded-full hover:bg-secondary/90 transition-colors inline-flex items-center gap-2 shadow-lg"
              >
                See Our Menu <ArrowRight size={16} />
              </Link>
              <Link
                to="/about"
                className="border border-white/30 text-white font-medium px-7 py-3.5 rounded-full hover:bg-white/10 transition-colors backdrop-blur-sm"
              >
                Our Story
              </Link>
            </motion.div>

            {/* Perks row */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-5">
              {perks.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-white/60 text-sm">
                  <Icon size={14} className="text-secondary" />
                  {label}
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          >
            <ChevronDown size={18} />
          </motion.div>
        </motion.div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="bg-primary text-primary-foreground py-10">
        <div className="container mx-auto px-6">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {stats.map((s) => (
              <motion.div key={s.label} variants={fadeUp} className="text-center">
                <p className="font-heading text-3xl md:text-4xl font-bold text-secondary">{s.value}</p>
                <p className="text-primary-foreground/60 text-sm mt-1">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FEATURED MENU ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <div>
              <motion.span
                variants={fadeUp}
                className="text-accent text-sm font-medium tracking-widest uppercase"
              >
                What We're Known For
              </motion.span>
              <motion.h2
                variants={fadeUp}
                className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-2"
              >
                Menu highlights
              </motion.h2>
            </div>
            <motion.div variants={fadeUp}>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all text-sm"
              >
                Full menu <ArrowRight size={15} />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {featuredItems.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-shadow cursor-pointer"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full shadow">
                    {item.tag}
                  </span>
                  <span className="absolute bottom-3 right-3 bg-background/90 text-primary font-bold text-sm px-3 py-1 rounded-full shadow">
                    {item.price}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-card-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT SNIPPET ── */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <div className="rounded-2xl overflow-hidden aspect-[4/3]">
                <img
                  src="/airo-assets/images/pages/home/about-interior"
                  alt="Inside Brew & Co. café"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-5 -right-5 bg-secondary text-primary rounded-xl px-6 py-4 shadow-xl hidden md:block">
                <p className="font-heading text-3xl font-bold">5+</p>
                <p className="text-xs font-medium text-primary/70">Years in Seattle</p>
              </div>
              {/* Decorative dot grid */}
              <div
                className="absolute -top-4 -left-4 w-24 h-24 hidden md:block opacity-30"
                style={{
                  backgroundImage: 'radial-gradient(circle, hsl(var(--primary)) 1.5px, transparent 1.5px)',
                  backgroundSize: '10px 10px',
                }}
              />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.span
                variants={fadeUp}
                className="text-accent text-sm font-medium tracking-widest uppercase"
              >
                Our Story
              </motion.span>
              <motion.h2
                variants={fadeUp}
                className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-2 mb-5"
              >
                A place to study,<br />relax, and connect.
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="text-muted-foreground text-base leading-relaxed mb-4"
              >
                Brew & Co. was born from a simple idea: Seattle deserves a café that feels like home. Not a chain. Not a showroom. A real place — with good coffee, warm light, and people who actually care.
              </motion.p>
              <motion.p
                variants={fadeUp}
                className="text-muted-foreground text-base leading-relaxed mb-8"
              >
                We're tucked into Capitol Hill, surrounded by students, creatives, and neighbors who've made us part of their daily rhythm. Come as you are. Stay as long as you need.
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-medium px-6 py-3 rounded-full hover:bg-primary/90 transition-colors"
                >
                  Our full story <ArrowRight size={15} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border border-border text-foreground font-medium px-6 py-3 rounded-full hover:bg-background transition-colors"
                >
                  Find us
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.span
              variants={fadeUp}
              className="text-accent text-sm font-medium tracking-widest uppercase"
            >
              What Regulars Say
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-2"
            >
              The regulars love it here
            </motion.h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                className={`bg-card rounded-2xl p-8 border border-border flex flex-col justify-between ${
                  i === 1 ? 'md:-mt-4 md:mb-4' : ''
                }`}
              >
                <div>
                  <Quote size={24} className="text-secondary mb-5" />
                  <p className="text-card-foreground text-base leading-relaxed mb-6 italic">
                    "{t.quote}"
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shrink-0">
                    <span className="text-primary-foreground text-xs font-bold">{t.initials}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">{t.name}</p>
                    <p className="text-muted-foreground text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── NEWSLETTER / LOYALTY ── */}
      <NewsletterSignup />

      {/* ── CTA ── */}
      <section className="relative py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('/airo-assets/images/pages/home/about-interior')` }}
        />
        <div className="absolute inset-0 bg-primary/88" />

        <div className="relative container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.span
                variants={fadeUp}
                className="text-secondary text-sm font-medium tracking-widest uppercase"
              >
                Come Visit
              </motion.span>
              <motion.h2
                variants={fadeUp}
                className="font-heading text-4xl md:text-5xl font-bold text-white mt-2 mb-5"
              >
                Come as you are.
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="text-white/65 text-base leading-relaxed mb-8"
              >
                No dress code. No judgment. Just great coffee and a seat that's yours for as long as you need it. We're open every day — come find your corner.
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-secondary text-primary font-semibold px-7 py-3.5 rounded-full hover:bg-secondary/90 transition-colors shadow-lg"
                >
                  Get directions <ArrowRight size={15} />
                </Link>
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 border border-white/25 text-white font-medium px-7 py-3.5 rounded-full hover:bg-white/10 transition-colors"
                >
                  See the menu
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/15"
            >
              <h3 className="font-heading text-xl font-bold text-white mb-6">Hours & Location</h3>
              <div className="flex flex-col gap-4 text-sm">
                <div className="flex justify-between border-b border-white/15 pb-3">
                  <span className="text-white/55">Monday – Friday</span>
                  <span className="font-medium text-white">7:00 am – 9:00 pm</span>
                </div>
                <div className="flex justify-between border-b border-white/15 pb-3">
                  <span className="text-white/55">Saturday – Sunday</span>
                  <span className="font-medium text-white">8:00 am – 8:00 pm</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-white/55">Address</span>
                  <span className="font-medium text-white text-right">
                    1204 Pike St<br />Seattle, WA 98101
                  </span>
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-white/15 flex items-center gap-2 text-white/50 text-xs">
                <Wifi size={12} className="text-secondary" />
                Free Wi-Fi · No time limit · Dog friendly
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
