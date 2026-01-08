import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Search, ShoppingBag, Heart, User, X } from 'lucide-react';
import { useStore } from '../../contexts/StoreContext';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';

export function Header() {
  const { cartCount, user, setIsCartOpen } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-[#0C0C0C] shadow-lg' : 'bg-[#0C0C0C]/95 backdrop-blur-md'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Mobile Menu Button */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden text-[#F3F3F3] hover:text-[#E6B325]">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] bg-[#0C0C0C] border-[#F3F3F3]/10">
              <MobileMenu onClose={() => setIsMobileMenuOpen(false)} />
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link to="/" className="font-bebas text-3xl lg:text-4xl text-[#F3F3F3] tracking-wider hover:text-[#E6B325] transition-colors">
            STAYTRUE
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link to="/shop" className="text-[#F3F3F3] hover:text-[#E6B325] transition-colors uppercase tracking-wide text-sm">
              Shop
            </Link>
            <Link to="/collections" className="text-[#F3F3F3] hover:text-[#E6B325] transition-colors uppercase tracking-wide text-sm">
              Collections
            </Link>
            <Link to="/lookbook" className="text-[#F3F3F3] hover:text-[#E6B325] transition-colors uppercase tracking-wide text-sm">
              Lookbook
            </Link>
            <Link to="/the-code" className="text-[#F3F3F3] hover:text-[#E6B325] transition-colors uppercase tracking-wide text-sm">
              The Code
            </Link>
            <Link to="/community" className="text-[#F3F3F3] hover:text-[#E6B325] transition-colors uppercase tracking-wide text-sm">
              Movement
            </Link>
            <Link to="/about" className="text-[#F3F3F3] hover:text-[#E6B325] transition-colors uppercase tracking-wide text-sm">
              About
            </Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-[#F3F3F3] hover:text-[#E6B325]"
            >
              <Search className="h-5 w-5" />
            </Button>
            
            <Link to="/wishlist">
              <Button variant="ghost" size="icon" className="text-[#F3F3F3] hover:text-[#E6B325]">
                <Heart className="h-5 w-5" />
              </Button>
            </Link>
            
            <Link to={user ? "/account" : "/login"}>
              <Button variant="ghost" size="icon" className="text-[#F3F3F3] hover:text-[#E6B325]">
                <User className="h-5 w-5" />
              </Button>
            </Link>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsCartOpen(true)}
              className="text-[#F3F3F3] hover:text-[#E6B325] relative"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#E6B325] text-[#0C0C0C] text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <div className="pb-4 animate-slide-down">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#D9D9D9]" />
              <Input
                type="search"
                placeholder="Search products..."
                className="pl-10 bg-[#F3F3F3]/10 border-[#F3F3F3]/20 text-[#F3F3F3] placeholder:text-[#D9D9D9]"
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchOpen(false)}
                className="absolute right-1 top-1/2 transform -translate-y-1/2 text-[#D9D9D9] hover:text-[#F3F3F3]"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const { user } = useStore();
  
  const menuItems = [
    { label: 'Shop', path: '/shop' },
    { label: 'Collections', path: '/collections' },
    { label: 'Lookbook', path: '/lookbook' },
    { label: 'The Code', path: '/the-code' },
    { label: 'Movement', path: '/community' },
    { label: 'About', path: '/about' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <div className="flex flex-col h-full py-8">
      <Link to="/" onClick={onClose} className="font-bebas text-4xl text-[#F3F3F3] mb-8 tracking-wider">
        STAYTRUE
      </Link>

      <nav className="flex flex-col gap-4 flex-1">
        {menuItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            onClick={onClose}
            className="text-[#F3F3F3] hover:text-[#E6B325] transition-colors uppercase tracking-wide py-2 border-b border-[#F3F3F3]/10"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-[#F3F3F3]/10">
        {user ? (
          <Link to="/account" onClick={onClose}>
            <Button className="w-full bg-[#E6B325] text-[#0C0C0C] hover:bg-[#E6B325]/90">
              My Account
            </Button>
          </Link>
        ) : (
          <Link to="/login" onClick={onClose}>
            <Button className="w-full bg-[#E6B325] text-[#0C0C0C] hover:bg-[#E6B325]/90">
              Sign In
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
