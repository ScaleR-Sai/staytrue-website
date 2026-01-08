import { Heart, ShoppingCart } from 'lucide-react';
import { Product } from '../lib/types';
import { Button } from './ui/button';
import { useWishlistStore } from '../lib/store';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { unsplash_tool } from '../tools/unsplash';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, removeItem, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  return (
    <div className="group relative">
      <a href={`/product/${product.slug}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-[3/4] bg-[var(--color-ash-grey)]/10 mb-4 overflow-hidden">
          <ImageWithFallback
            src={`https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop`}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.drop && (
              <span className="bg-[var(--color-street-gold)] text-[var(--color-primary-black)] px-3 py-1 text-xs uppercase tracking-wider">
                {product.drop}
              </span>
            )}
            {!product.inStock && (
              <span className="bg-red-600 text-white px-3 py-1 text-xs uppercase tracking-wider">
                Sold Out
              </span>
            )}
          </div>

          {/* Hover Actions */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <Button
              size="icon"
              className="bg-white text-black hover:bg-[var(--color-street-gold)] hover:text-black"
              onClick={(e) => {
                e.preventDefault();
                window.location.href = `/product/${product.slug}`;
              }}
            >
              <ShoppingCart className="size-4" />
            </Button>
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          <h3 className="group-hover:text-[var(--color-street-gold)] transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-[var(--color-ash-grey)]">{product.category}</p>
          <p className="heading-display text-xl">${product.price.toFixed(2)}</p>
        </div>
      </a>

      {/* Wishlist Button */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-4 right-4 bg-white/90 hover:bg-white text-black"
        onClick={(e) => {
          e.preventDefault();
          if (inWishlist) {
            removeItem(product.id);
          } else {
            addItem(product);
          }
        }}
      >
        <Heart
          className={`size-4 ${inWishlist ? 'fill-current text-red-500' : ''}`}
        />
      </Button>
    </div>
  );
}
