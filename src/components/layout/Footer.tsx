import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { useStore } from '../../contexts/StoreContext';
import { toast } from 'sonner';

export function Footer() {
  const { subscribeNewsletter } = useStore();
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await subscribeNewsletter(email);
      toast.success('Welcome to the movement! Check your email.');
      setEmail('');
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    }
  };

  return (
    <footer className="bg-[#0C0C0C] text-[#F3F3F3] pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <Link to="/" className="font-bebas text-3xl tracking-wider inline-block mb-4">
              STAYTRUE
            </Link>
            <p className="text-[#D9D9D9] mb-6 leading-relaxed">
              Always be determined.<br />
              Be positive.<br />
              Stay genuine.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h3 className="font-bebas text-xl tracking-wide mb-4">SHOP</h3>
            <ul className="space-y-2">
              <li><Link to="/shop" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">All Products</Link></li>
              <li><Link to="/collections" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">Collections</Link></li>
              <li><Link to="/shop?category=Tops" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">Tops</Link></li>
              <li><Link to="/shop?category=Bottoms" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">Bottoms</Link></li>
              <li><Link to="/shop?category=Outerwear" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">Outerwear</Link></li>
              <li><Link to="/shop?category=Accessories" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">Accessories</Link></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-bebas text-xl tracking-wide mb-4">COMPANY</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">About Us</Link></li>
              <li><Link to="/the-code" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">The Code</Link></li>
              <li><Link to="/community" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">Community</Link></li>
              <li><Link to="/blog" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">Contact</Link></li>
              <li><Link to="/faq" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h3 className="font-bebas text-xl tracking-wide mb-4">SUPPORT</h3>
            <ul className="space-y-2">
              <li><Link to="/account" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">My Account</Link></li>
              <li><Link to="/track-order" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">Track Order</Link></li>
              <li><Link to="/shipping-policy" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">Shipping</Link></li>
              <li><Link to="/refund-policy" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">Returns</Link></li>
              <li><Link to="/terms" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">Terms</Link></li>
              <li><Link to="/privacy" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">Privacy</Link></li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-[#F3F3F3]/10 pt-12 mb-12">
          <div className="max-w-md mx-auto text-center">
            <h3 className="font-bebas text-2xl tracking-wide mb-2">JOIN THE MOVEMENT</h3>
            <p className="text-[#D9D9D9] mb-6">Get exclusive drops, early access, and stay connected with the StayTrue family.</p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-[#F3F3F3]/10 border-[#F3F3F3]/20 text-[#F3F3F3] placeholder:text-[#D9D9D9]"
              />
              <Button type="submit" className="bg-[#E6B325] text-[#0C0C0C] hover:bg-[#E6B325]/90 whitespace-nowrap">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#F3F3F3]/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#D9D9D9] text-sm">
              &copy; {new Date().getFullYear()} StayTrue. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link to="/privacy" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">
                Terms & Conditions
              </Link>
              <Link to="/cookie-policy" className="text-[#D9D9D9] hover:text-[#E6B325] transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useState } from 'react';
