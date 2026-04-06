import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Gift, Coffee, Sparkles, ArrowRight, CheckCircle } from 'lucide-react';

const perks = [
  { icon: Coffee, text: 'Free drink on your birthday' },
  { icon: Gift, text: 'Exclusive member-only deals' },
  { icon: Sparkles, text: 'Early access to seasonal menus' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setLoading(true);
    // Simulate async signup
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 900);
  }

  return (
    <section className="py-24 bg-muted border-t border-border">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {/* Left: copy */}
            <div>
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-secondary/30 text-primary text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-5">
                <Mail size={12} />
                Loyalty Club
              </motion.div>
              <motion.h2
                variants={fadeUp}
                className="font-heading text-4xl md:text-5xl font-bold text-foreground leading-tight mb-4"
              >
                Join the<br />
                <em className="not-italic text-primary">Brew & Co.</em> crew.
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="text-muted-foreground text-base leading-relaxed mb-8"
              >
                Sign up for our loyalty list and get perks just for being a regular. No spam — just good stuff from your favorite café.
              </motion.p>

              {/* Perks */}
              <motion.ul variants={stagger} className="flex flex-col gap-3">
                {perks.map(({ icon: Icon, text }) => (
                  <motion.li
                    key={text}
                    variants={fadeUp}
                    className="flex items-center gap-3 text-sm text-foreground"
                  >
                    <span className="w-8 h-8 rounded-full bg-secondary/40 flex items-center justify-center shrink-0">
                      <Icon size={14} className="text-primary" />
                    </span>
                    {text}
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            {/* Right: form card */}
            <motion.div
              variants={fadeUp}
              className="bg-card border border-border rounded-2xl p-8 shadow-sm"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center text-center gap-4 py-6"
                >
                  <div className="w-14 h-14 rounded-full bg-accent/15 flex items-center justify-center">
                    <CheckCircle size={28} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-foreground">You're in!</h3>
                    <p className="text-muted-foreground text-sm mt-1.5 leading-relaxed">
                      Welcome to the crew. Check your inbox for a little welcome gift from us.
                    </p>
                  </div>
                  <div className="mt-2 text-xs text-muted-foreground bg-muted rounded-xl px-4 py-3 w-full">
                    Signed up as <span className="font-semibold text-foreground">{email}</span>
                  </div>
                </motion.div>
              ) : (
                <>
                  <h3 className="font-heading text-xl font-bold text-card-foreground mb-1">
                    Get your perks
                  </h3>
                  <p className="text-muted-foreground text-sm mb-6">
                    Enter your email and we'll take care of the rest.
                  </p>

                  <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                    {/* Name */}
                    <div>
                      <label htmlFor="loyalty-name" className="block text-sm font-medium text-foreground mb-1.5">
                        First name
                      </label>
                      <input
                        id="loyalty-name"
                        type="text"
                        placeholder="e.g. Maya"
                        className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="loyalty-email" className="block text-sm font-medium text-foreground mb-1.5">
                        Email address <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="loyalty-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setError(''); }}
                        placeholder="you@example.com"
                        className={`w-full bg-background border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors ${
                          error ? 'border-destructive focus:border-destructive' : 'border-border focus:border-primary'
                        }`}
                      />
                      {error && (
                        <p className="text-destructive text-xs mt-1.5">{error}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold py-3.5 rounded-full hover:bg-primary/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed text-sm mt-1"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                          Joining...
                        </span>
                      ) : (
                        <>
                          Join the Loyalty Club <ArrowRight size={15} />
                        </>
                      )}
                    </button>

                    <p className="text-muted-foreground text-xs text-center">
                      No spam, ever. Unsubscribe anytime.
                    </p>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
