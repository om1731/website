import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, Phone, Mail, Instagram, Facebook, Twitter, Send, CheckCircle } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const hours = [
  { day: 'Monday', time: '7:00 am – 9:00 pm' },
  { day: 'Tuesday', time: '7:00 am – 9:00 pm' },
  { day: 'Wednesday', time: '7:00 am – 9:00 pm' },
  { day: 'Thursday', time: '7:00 am – 9:00 pm' },
  { day: 'Friday', time: '7:00 am – 9:00 pm' },
  { day: 'Saturday', time: '8:00 am – 8:00 pm' },
  { day: 'Sunday', time: '8:00 am – 8:00 pm' },
];

const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission delay
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      <title>Contact — Brew & Co. Seattle</title>
      <meta
        name="description"
        content="Get in touch with Brew & Co. in Seattle's Capitol Hill. Find our hours, address, and send us a message."
      />

      {/* ── HERO ── */}
      <section className="relative h-64 md:h-80 flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('/airo-assets/images/pages/contact/hero')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A0E]/85 via-[#2C1A0E]/40 to-transparent" />
        <div className="relative container mx-auto px-6 pb-10">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-secondary text-sm font-medium tracking-widest uppercase"
          >
            We'd Love to Hear From You
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-4xl md:text-6xl font-bold text-white mt-1"
          >
            Contact Us
          </motion.h1>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* ── LEFT: Info ── */}
            <motion.div
              className="lg:col-span-2 flex flex-col gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              {/* Address */}
              <motion.div variants={fadeUp} className="bg-card border border-border rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-secondary/20 flex items-center justify-center">
                    <MapPin size={17} className="text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-card-foreground">Find Us</h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  1204 Pike St<br />
                  Seattle, WA 98101<br />
                  Capitol Hill neighborhood
                </p>
                <a
                  href="https://maps.google.com/?q=1204+Pike+St+Seattle+WA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Open in Google Maps →
                </a>
              </motion.div>

              {/* Contact Details */}
              <motion.div variants={fadeUp} className="bg-card border border-border rounded-2xl p-7">
                <h3 className="font-heading text-lg font-bold text-card-foreground mb-5">Get in Touch</h3>
                <div className="flex flex-col gap-4">
                  <a
                    href="tel:+12065550192"
                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                      <Phone size={14} className="text-primary" />
                    </div>
                    (206) 555-0192
                  </a>
                  <a
                    href="mailto:hello@brewandco.com"
                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                      <Mail size={14} className="text-primary" />
                    </div>
                    hello@brewandco.com
                  </a>
                </div>
                <div className="border-t border-border mt-5 pt-5">
                  <p className="text-xs text-muted-foreground mb-3 uppercase tracking-widest font-medium">Follow Along</p>
                  <div className="flex gap-3">
                    {[
                      { icon: Instagram, label: 'Instagram', href: '#' },
                      { icon: Facebook, label: 'Facebook', href: '#' },
                      { icon: Twitter, label: 'Twitter', href: '#' },
                    ].map(({ icon: Icon, label, href }) => (
                      <a
                        key={label}
                        href={href}
                        aria-label={label}
                        className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:bg-secondary/20 hover:text-primary transition-colors"
                      >
                        <Icon size={15} />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Hours */}
              <motion.div variants={fadeUp} className="bg-card border border-border rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-lg bg-secondary/20 flex items-center justify-center">
                    <Clock size={17} className="text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-card-foreground">Hours</h3>
                </div>
                <div className="flex flex-col gap-2.5">
                  {hours.map(({ day, time }) => (
                    <div
                      key={day}
                      className={`flex justify-between text-sm py-1.5 border-b border-border last:border-0 ${
                        day === today ? 'text-primary font-semibold' : 'text-muted-foreground'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {day === today && (
                          <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
                        )}
                        {day}
                      </span>
                      <span>{time}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* ── RIGHT: Form ── */}
            <motion.div
              className="lg:col-span-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="mb-8">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">Send us a message</h2>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  Have a question, feedback, or want to book a private event? We read every message and reply within one business day.
                </p>
              </motion.div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="bg-card border border-border rounded-2xl p-12 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-accent/15 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle size={28} className="text-accent" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-foreground mb-2">Message sent!</h3>
                  <p className="text-muted-foreground text-sm max-w-sm mx-auto mb-6">
                    Thanks for reaching out. We'll get back to you at <strong>{form.email}</strong> within one business day.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  variants={stagger}
                  onSubmit={handleSubmit}
                  className="bg-card border border-border rounded-2xl p-8 flex flex-col gap-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <motion.div variants={fadeUp} className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-sm font-medium text-foreground">
                        Your name <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Jane Smith"
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      />
                    </motion.div>
                    <motion.div variants={fadeUp} className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-sm font-medium text-foreground">
                        Email address <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jane@example.com"
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      />
                    </motion.div>
                  </div>

                  <motion.div variants={fadeUp} className="flex flex-col gap-1.5">
                    <label htmlFor="subject" className="text-sm font-medium text-foreground">
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                    >
                      <option value="">Select a topic…</option>
                      <option value="general">General question</option>
                      <option value="event">Private event booking</option>
                      <option value="catering">Catering inquiry</option>
                      <option value="feedback">Feedback or suggestion</option>
                      <option value="press">Press or media</option>
                      <option value="other">Something else</option>
                    </select>
                  </motion.div>

                  <motion.div variants={fadeUp} className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-sm font-medium text-foreground">
                      Message <span className="text-destructive">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us what's on your mind…"
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
                    />
                  </motion.div>

                  <motion.div variants={fadeUp}>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold px-8 py-3.5 rounded-full hover:bg-primary/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send Message <Send size={15} />
                        </>
                      )}
                    </button>
                  </motion.div>
                </motion.form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── MAP EMBED ── */}
      <section className="bg-muted border-t border-border">
        <div className="container mx-auto px-6 py-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="mb-8"
          >
            <motion.span variants={fadeUp} className="text-accent text-sm font-medium tracking-widest uppercase">
              Capitol Hill
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-heading text-3xl font-bold text-foreground mt-1">
              1204 Pike St, Seattle
            </motion.h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden border border-border h-72 md:h-96 bg-card flex items-center justify-center"
          >
            <iframe
              title="Brew & Co. location map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2689.5!2d-122.3321!3d47.6131!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54906ab4b3e5a5b5%3A0x1!2s1204+Pike+St%2C+Seattle%2C+WA+98101!5e0!3m2!1sen!2sus!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </section>

      {/* ── FAQ STRIP ── */}
      <section className="py-16 bg-background border-t border-border">
        <div className="container mx-auto px-6">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {[
              {
                q: 'Do you have Wi-Fi?',
                a: 'Yes — fast, free, and no time limit. Password is on the chalkboard by the counter.',
              },
              {
                q: 'Can I book a private event?',
                a: "We host private events on Sunday evenings. Use the form above and select 'Private event booking'.",
              },
              {
                q: 'Do you offer catering?',
                a: 'We do! Coffee service and pastry trays for up to 50 people. Reach out at least one week in advance.',
              },
            ].map(({ q, a }) => (
              <motion.div key={q} variants={fadeUp} className="bg-card border border-border rounded-2xl p-6">
                <h3 className="font-heading text-base font-bold text-card-foreground mb-2">{q}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{a}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
