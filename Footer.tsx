import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, MapPin, Clock, Phone, Mail } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [footerEmail, setFooterEmail] = useState('');
  const [footerDone, setFooterDone] = useState(false);

  function handleFooterSignup(e: React.FormEvent) {
    e.preventDefault();
    if (!footerEmail.includes('@')) return;
    setFooterDone(true);
  }

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-heading text-2xl font-bold mb-3">Brew & Co.</h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Your favorite study spot in Seattle. Specialty coffee, fresh food, and a warm place to belong.
            </p>
            <div className="flex gap-4 mt-5">
              <a
                href="#"
                aria-label="Instagram"
                className="text-primary-foreground/60 hover:text-primary-foreground transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="text-primary-foreground/60 hover:text-primary-foreground transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="text-primary-foreground/60 hover:text-primary-foreground transition-colors"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-primary-foreground/50 mb-4">
              Explore
            </h4>
            <nav className="flex flex-col gap-2.5">
              {[
                { href: '/', label: 'Home' },
                { href: '/menu', label: 'Menu' },
                { href: '/about', label: 'About Us' },
                { href: '/contact', label: 'Contact' },
              ].map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-primary-foreground/50 mb-4">
              Hours
            </h4>
            <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
              <div className="flex items-start gap-2">
                <Clock size={14} className="mt-0.5 shrink-0 text-secondary" />
                <div>
                  <p>Mon – Fri: 7am – 9pm</p>
                  <p>Sat – Sun: 8am – 8pm</p>
                </div>
              </div>
            </div>
          </div>

          {/* Location */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-primary-foreground/50 mb-4">
              Find Us
            </h4>
            <div className="flex flex-col gap-3 text-sm text-primary-foreground/70">
              <div className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0 text-secondary" />
                <p>
                  1204 Pike St<br />
                  Seattle, WA 98101
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="shrink-0 text-secondary" />
                <p>(206) 555-0192</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-10 pb-2">
          {/* Compact newsletter strip */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-3">
              <Mail size={16} className="text-secondary shrink-0" />
              <p className="text-sm text-primary-foreground/80">
                <span className="font-semibold text-primary-foreground">Join the loyalty club</span>
                {' '}— free drink on your birthday, member deals, and more.
              </p>
            </div>
            {footerDone ? (
              <p className="text-secondary text-sm font-medium shrink-0">You're in! ✓</p>
            ) : (
              <form onSubmit={handleFooterSignup} className="flex gap-2 w-full md:w-auto shrink-0">
                <input
                  type="email"
                  required
                  value={footerEmail}
                  onChange={(e) => setFooterEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 text-sm rounded-full px-4 py-2 focus:outline-none focus:border-secondary transition-colors w-48"
                />
                <button
                  type="submit"
                  className="bg-secondary text-primary text-sm font-semibold px-5 py-2 rounded-full hover:bg-secondary/90 transition-colors shrink-0"
                >
                  Sign up
                </button>
              </form>
            )}
          </div>

          {/* Bottom bar */}
          <div className="border-t border-primary-foreground/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-primary-foreground/40">
            <p>© {currentYear} Brew & Co. All rights reserved.</p>
            <div className="flex gap-5">
              <Link to="#" className="hover:text-primary-foreground/70 transition-colors">Privacy Policy</Link>
              <Link to="#" className="hover:text-primary-foreground/70 transition-colors">Terms of Use</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
