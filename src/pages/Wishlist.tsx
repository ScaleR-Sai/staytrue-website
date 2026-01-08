import { Link } from 'react-router-dom';
import { useStore } from '../contexts/StoreContext';
import { ProductCard } from '../components/product/ProductCard';
import { Heart, ShoppingBag } from 'lucide-react';
import { Button } from '../components/ui/button';

export function Wishlist() {
  const { wishlist, addToCart } = useStore();

  const handleAddAllToCart = () => {
    wishlist.forEach(product => {
      addToCart(product, product.sizes[0], product.colors[0], 1);
    });
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-2xl text-center py-16">
          <Heart className="h-24 w-24 text-[#D9D9D9] mx-auto mb-6" />
          <h1 className="font-bebas text-4xl mb-4 tracking-wide">YOUR WISHLIST IS EMPTY</h1>
          <p className="text-[#0C0C0C]/70 mb-8">
            Save items you love to your wishlist
          </p>
          <Link to="/shop">
            <Button className="bg-[#0C0C0C] text-[#F3F3F3] hover:bg-[#0C0C0C]/90">
              SHOP NOW
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="font-bebas text-4xl md:text-5xl tracking-wide">YOUR WISHLIST</h1>
            <p className="text-[#0C0C0C]/70">{wishlist.length} items</p>
          </div>
          <Button
            onClick={handleAddAllToCart}
            className="bg-[#0C0C0C] text-[#F3F3F3] hover:bg-[#0C0C0C]/90"
          >
            <ShoppingBag className="mr-2 h-4 w-4" />
            ADD ALL TO BAG
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Wishlist;
