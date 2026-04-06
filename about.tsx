import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Coffee, Heart, Leaf, Users } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const values = [
  {
    icon: Coffee,
    title: 'Craft Over Convenience',
    description:
      "Every drink is made to order, every pastry baked fresh. We don't cut corners — we just cut croissants.",
  },
  {
    icon: Heart,
    title: 'Genuinely Welcoming',
    description:
      'We remember your name before your order. This is a place where everyone belongs, no matter how long you stay.',
  },
  {
    icon: Leaf,
    title: 'Sustainably Sourced',
    description:
      'Our beans are ethically sourced from small farms. Our packaging is compostable. We care about what we leave behind.',
  },
  {
    icon: Users,
    title: 'Community First',
    description:
      "We host study nights, open mics, and local art shows. Brew & Co. is more than a café — it's a neighborhood anchor.",
  },
];



const milestones = [
  { year: '2019', event: 'Brew & Co. opens its doors on Pike St, Seattle.' },
  { year: '2020', event: 'Survived the pandemic with curbside service and community support.' },
  { year: '2021', event: 'Launched our student loyalty program — now 2,000+ members strong.' },
  { year: '2023', event: 'Named "Best Independent Café" by Seattle Weekly readers.' },
  { year: '2024', event: 'Expanded our kitchen and added the full food menu.' },
  { year: '2025', event: 'Still here. Still brewing. Still yours.' },
];

export default function AboutPage() {
  return (
    <>
      <title>About Us — Brew & Co. Seattle</title>
      <meta
        name="description"
        content="Learn the story behind Brew & Co. — a student-friendly specialty café in Seattle's Capitol Hill, built on great coffee, community, and craft."
      />

      {/* ── HERO ── */}
      <section className="relative h-72 md:h-96 flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('/airo-assets/images/pages/about/hero')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A0E]/85 via-[#2C1A0E]/40 to-transparent" />
        <div className="relative container mx-auto px-6 pb-10">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-secondary text-sm font-medium tracking-widest uppercase"
          >
            Capitol Hill, Seattle — Since 2019
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-4xl md:text-6xl font-bold text-white mt-1"
          >
            About Us
          </motion.h1>
        </div>
      </section>

      {/* ── ORIGIN STORY ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.span variants={fadeUp} className="text-accent text-sm font-medium tracking-widest uppercase">
                How It Started
              </motion.span>
              <motion.h2
                variants={fadeUp}
                className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-2 mb-6"
              >
                Built for the people<br />who stay a while.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground text-base leading-relaxed mb-4">
                Brew & Co. started with a frustration. Every café in Seattle was either too loud, too expensive, or too precious about their Wi-Fi password. Founder Jordan Ellis wanted something different — a place where a student could nurse a latte for three hours without guilt, and a freelancer could actually get work done.
              </motion.p>
              <motion.p variants={fadeUp} className="text-muted-foreground text-base leading-relaxed mb-4">
                So in the fall of 2019, Jordan signed a lease on a narrow storefront on Pike St, painted the walls a warm cream, and opened the doors with six drinks on the menu and a playlist that still plays every Tuesday.
              </motion.p>
              <motion.p variants={fadeUp} className="text-muted-foreground text-base leading-relaxed">
                Five years later, the menu has grown, the team has grown, and the regulars have become family. But the feeling? That hasn't changed at all.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                <img
                  src="/airo-assets/images/pages/about/founder"
                  alt="Jordan Ellis, founder of Brew & Co."
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 bg-primary text-primary-foreground rounded-xl px-6 py-4 shadow-lg hidden md:block">
                <p className="font-heading text-3xl font-bold">2,000+</p>
                <p className="text-xs font-medium text-primary-foreground/70">Loyalty Members</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.span variants={fadeUp} className="text-accent text-sm font-medium tracking-widest uppercase">
              What We Stand For
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-2"
            >
              Our values
            </motion.h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {values.map((v) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                className="bg-card border border-border rounded-2xl p-8 flex gap-5"
              >
                <div className="shrink-0 w-11 h-11 rounded-xl bg-secondary/20 flex items-center justify-center">
                  <v.icon size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-card-foreground mb-2">{v.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{v.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── COMMUNITY PHOTO ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="rounded-2xl overflow-hidden aspect-[4/3]"
            >
              <img
                src="/airo-assets/images/pages/about/community"
                alt="Students and regulars at Brew & Co."
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.span variants={fadeUp} className="text-accent text-sm font-medium tracking-widest uppercase">
                Our People
              </motion.span>
              <motion.h2
                variants={fadeUp}
                className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-2 mb-6"
              >
                The regulars make<br />this place real.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground text-base leading-relaxed mb-4">
                We're proud to be the café where UW students pull all-nighters, where freelancers take their first calls, and where friends meet every Sunday without needing to plan it.
              </motion.p>
              <motion.p variants={fadeUp} className="text-muted-foreground text-base leading-relaxed mb-8">
                We host monthly open mic nights, student art exhibitions, and community study sessions. Because a great café isn't just about the coffee — it's about what happens over it.
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-8">
                {[
                  { stat: '5+', label: 'Years in Seattle' },
                  { stat: '200+', label: 'Drinks on rotation' },
                  { stat: '12', label: 'Events per year' },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="font-heading text-3xl font-bold text-primary">{s.stat}</p>
                    <p className="text-muted-foreground text-sm">{s.label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-6">
          <motion.div
            className="mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.span variants={fadeUp} className="text-accent text-sm font-medium tracking-widest uppercase">
              The Journey
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-2"
            >
              Our story so far
            </motion.h2>
          </motion.div>

          <motion.div
            className="relative max-w-2xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {/* Vertical line */}
            <div className="absolute left-[72px] top-2 bottom-2 w-px bg-border hidden sm:block" />

            <div className="flex flex-col gap-8">
              {milestones.map((m) => (
                <motion.div key={m.year} variants={fadeUp} className="flex gap-6 items-start">
                  <div className="shrink-0 w-[72px] text-right">
                    <span className="font-heading text-sm font-bold text-primary">{m.year}</span>
                  </div>
                  <div className="relative shrink-0 mt-1 hidden sm:block">
                    <div className="w-3 h-3 rounded-full bg-secondary border-2 border-primary" />
                  </div>
                  <p className="text-foreground text-sm leading-relaxed pt-0.5">{m.event}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              className="font-heading text-4xl md:text-5xl font-bold mb-4"
            >
              Come be part of the story.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-primary-foreground/75 text-lg max-w-xl mx-auto mb-8"
            >
              We're open every day. Pull up a chair, order something warm, and stay as long as you like.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4">
              <Link
                to="/menu"
                className="bg-secondary text-primary font-semibold px-7 py-3.5 rounded-full hover:bg-secondary/90 transition-colors inline-flex items-center gap-2"
              >
                See Our Menu <ArrowRight size={15} />
              </Link>
              <Link
                to="/contact"
                className="border border-primary-foreground/30 text-primary-foreground font-medium px-7 py-3.5 rounded-full hover:bg-primary-foreground/10 transition-colors"
              >
                Find Us
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
