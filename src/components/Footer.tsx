import { Instagram, Twitter, Youtube, Facebook } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter signup logic
    alert('Thanks for joining the movement!');
  };

  return (
    <footer className="bg-[var(--color-primary-black)] border-t border-[var(--color-ash-grey)]/10 mt-20">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        {/* Newsletter Section */}
        <div className="mb-12 pb-12 border-b border-[var(--color-ash-grey)]/10">
          <div className="max-w-2xl">
            <h3 className="text-3xl md:text-4xl mb-4">Join The Movement</h3>
            <p className="text-[var(--color-ash-grey)] mb-6">
              Stay updated on drops, culture, and exclusive content.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-[var(--color-off-white)]/5 border-[var(--color-ash-grey)]/20 text-[var(--color-off-white)] placeholder:text-[var(--color-ash-grey)]/50"
                required
              />
              <Button
                type="submit"
                className="bg-[var(--color-street-gold)] text-[var(--color-primary-black)] hover:bg-[var(--color-street-gold)]/90 px-8"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Shop */}
          <div>
            <h4 className="heading-display text-xl mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/shop" className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors">
                  All Products
                </a>
              </li>
              <li>
                <a href="/collections" className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors">
                  Collections
                </a>
              </li>
              <li>
                <a href="/shop?category=new" className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors">
                  New Arrivals
                </a>
              </li>
              <li>
                <a href="/shop?sale=true" className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors">
                  Sale
                </a>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="heading-display text-xl mb-4">About</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/about" className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="/the-code" className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors">
                  The Code
                </a>
              </li>
              <li>
                <a href="/community" className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors">
                  Community
                </a>
              </li>
              <li>
                <a href="/blog" className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors">
                  Journal
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="heading-display text-xl mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/contact" className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/faq" className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/order-tracking" className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors">
                  Track Order
                </a>
              </li>
              <li>
                <a href="/shipping-policy" className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors">
                  Shipping
                </a>
              </li>
              <li>
                <a href="/refund-policy" className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors">
                  Returns
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="heading-display text-xl mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/privacy-policy" className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms-conditions" className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="/cookie-policy" className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[var(--color-ash-grey)]/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="heading-display text-xl">STAYTRUE</span>
            <span className="text-[var(--color-ash-grey)] text-sm">
              © {new Date().getFullYear()} All rights reserved.
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="size-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="size-5" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors"
              aria-label="YouTube"
            >
              <Youtube className="size-5" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-ash-grey)] hover:text-[var(--color-street-gold)] transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="size-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
