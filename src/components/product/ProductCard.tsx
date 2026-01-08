import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../../contexts/StoreContext';
import { useStore } from '../../contexts/StoreContext';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { cn } from '../../components/ui/utils';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore();
  const inWishlist = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Add with default selections
    addToCart(product, product.sizes[0], product.colors[0], 1);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="relative overflow-hidden bg-white rounded mb-4 hover-zoom">
        <img
          src={product.image}
          alt={product.name}
          className="w-full aspect-[3/4] object-cover"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.featured && (
            <Badge className="bg-[#E6B325] text-[#0C0C0C] border-0">
              FEATURED
            </Badge>
          )}
          {product.drop && (
            <Badge className="bg-[#0C0C0C] text-[#F3F3F3] border-0">
              {product.drop}
            </Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={handleWishlistToggle}
          className={cn(
            "absolute top-3 right-3 bg-white/90 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity",
            inWishlist && "opacity-100"
          )}
        >
          <Heart className={cn("h-4 w-4", inWishlist && "fill-[#F05A28] text-[#F05A28]")} />
        </Button>

        {/* Quick Add Button */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            onClick={handleQuickAdd}
            className="w-full bg-[#E6B325] text-[#0C0C0C] hover:bg-[#E6B325]/90 h-10"
          >
            <ShoppingBag className="h-4 w-4 mr-2" />
            QUICK ADD
          </Button>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-1">
        <h3 className="font-bebas text-lg tracking-wide group-hover:text-[#E6B325] transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-[#0C0C0C]/70">{product.category}</p>
        <p className="font-bebas text-xl">${product.price}</p>
        
        {/* Color Swatches */}
        {product.colors.length > 0 && (
          <div className="flex gap-1 pt-1">
            {product.colors.slice(0, 4).map((color) => (
              <div
                key={color}
                className="w-6 h-6 rounded-full border-2 border-[#0C0C0C]/20"
                style={{
                  backgroundColor: color === 'Black' ? '#0C0C0C' :
                                 color === 'Off White' ? '#F3F3F3' :
                                 color === 'Ash Grey' ? '#D9D9D9' :
                                 color === 'Gold' ? '#E6B325' :
                                 color === 'Burnt Orange' ? '#F05A28' :
                                 color === 'Olive' ? '#556B2F' :
                                 color === 'Tan' ? '#D2B48C' :
                                 color === 'Navy' ? '#000080' :
                                 color === 'White' ? '#FFFFFF' :
                                 color === 'Grey' ? '#808080' :
                                 '#000000'
                }}
                title={color}
              />
            ))}
            {product.colors.length > 4 && (
              <div className="w-6 h-6 rounded-full border-2 border-[#0C0C0C]/20 flex items-center justify-center bg-[#F3F3F3] text-xs">
                +{product.colors.length - 4}
              </div>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
