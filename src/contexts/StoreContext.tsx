import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  collection: string;
  description: string;
  sizes: string[];
  colors: string[];
  featured: boolean;
  drop?: string;
  images?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
  color: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  orders: Order[];
  addresses: Address[];
}

export interface Address {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  date: string;
  status: 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: CartItem[];
  total: number;
  trackingNumber?: string;
  shippingAddress: Address;
}

interface StoreContextType {
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, size: string, color: string, quantity?: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateCartQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  
  // Wishlist
  wishlist: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  
  // User
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  
  // Cart Drawer
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  
  // Newsletter
  newsletterEmail: string;
  setNewsletterEmail: (email: string) => void;
  subscribeNewsletter: (email: string) => Promise<void>;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  // Load from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('staytrue_cart');
    const savedWishlist = localStorage.getItem('staytrue_wishlist');
    const savedUser = localStorage.getItem('staytrue_user');
    
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  // Save to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem('staytrue_cart', JSON.stringify(cart));
  }, [cart]);

  // Save to localStorage whenever wishlist changes
  useEffect(() => {
    localStorage.setItem('staytrue_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Save to localStorage whenever user changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('staytrue_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('staytrue_user');
    }
  }, [user]);

  const addToCart = (product: Product, size: string, color: string, quantity: number = 1) => {
    setCart(prev => {
      const existingItem = prev.find(
        item => item.product.id === product.id && item.size === size && item.color === color
      );
      
      if (existingItem) {
        return prev.map(item =>
          item.product.id === product.id && item.size === size && item.color === color
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      
      return [...prev, { product, quantity, size, color }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string, size: string, color: string) => {
    setCart(prev => prev.filter(
      item => !(item.product.id === productId && item.size === size && item.color === color)
    ));
  };

  const updateCartQuantity = (productId: string, size: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    
    setCart(prev => prev.map(item =>
      item.product.id === productId && item.size === size && item.color === color
        ? { ...item, quantity }
        : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToWishlist = (product: Product) => {
    setWishlist(prev => {
      if (prev.find(p => p.id === product.id)) return prev;
      return [...prev, product];
    });
  };

  const removeFromWishlist = (productId: string) => {
    setWishlist(prev => prev.filter(p => p.id !== productId));
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some(p => p.id === productId);
  };

  const login = async (email: string, password: string) => {
    // Mock login - in production this would call your backend
    const mockUser: User = {
      id: '1',
      email,
      name: 'StayTrue Member',
      orders: [],
      addresses: []
    };
    setUser(mockUser);
  };

  const signup = async (email: string, password: string, name: string) => {
    // Mock signup - in production this would call your backend
    const mockUser: User = {
      id: Date.now().toString(),
      email,
      name,
      orders: [],
      addresses: []
    };
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  const subscribeNewsletter = async (email: string) => {
    // Mock subscription - in production this would call your backend
    console.log('Newsletter subscription:', email);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
  };

  const value: StoreContextType = {
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    cartTotal,
    cartCount,
    wishlist,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    user,
    login,
    signup,
    logout,
    isCartOpen,
    setIsCartOpen,
    newsletterEmail,
    setNewsletterEmail,
    subscribeNewsletter
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
