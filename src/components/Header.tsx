import { useState } from 'react';
import { Menu, X, ShoppingCart, Heart, Search, User } from 'lucide-react';
import { Button } from './ui/button';
import { useCartStore } from '../lib/store';
import { CartDrawer } from './CartDrawer';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const itemCount = useCartStore((state) => state.getItemCount());

  const navLinks = [
    { name: 'Shop', href: '/shop' },
    { name: 'Collections', href: '/collections' },
    { name: 'Lookbook', href: '/lookbook' },
    { name: 'The Code', href: '/the-code' },
    { name: 'Community', href: '/community' },
    { name: 'About', href: '/about' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-primary-black)]/95 backdrop-blur-sm border-b border-[var(--color-ash-grey)]/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="/" className="heading-display text-2xl md:text-3xl tracking-wider">
              STAYTRUE
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm uppercase tracking-wider hover:text-[var(--color-street-gold)] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2 md:gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="hover:text-[var(--color-street-gold)] transition-colors"
                aria-label="Search"
              >
                <Search className="size-5" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="hover:text-[var(--color-street-gold)] transition-colors"
                aria-label="Wishlist"
                onClick={() => window.location.href = '/wishlist'}
              >
                <Heart className="size-5" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="hover:text-[var(--color-street-gold)] transition-colors"
                aria-label="Account"
                onClick={() => window.location.href = '/account/login'}
              >
                <User className="size-5" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="relative hover:text-[var(--color-street-gold)] transition-colors"
                onClick={() => setCartOpen(true)}
                aria-label="Cart"
              >
                <ShoppingCart className="size-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[var(--color-street-gold)] text-[var(--color-primary-black)] text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Button>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Menu"
              >
                {mobileMenuOpen ? (
                  <X className="size-6" />
                ) : (
                  <Menu className="size-6" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[var(--color-ash-grey)]/10 bg-[var(--color-primary-black)]">
            <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg uppercase tracking-wider hover:text-[var(--color-street-gold)] transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Cart Drawer */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
