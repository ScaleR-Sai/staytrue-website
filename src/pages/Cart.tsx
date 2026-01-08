import { Link } from 'react-router-dom';
import { useStore } from '../contexts/StoreContext';
import { Button } from '../components/ui/button';
import { Plus, Minus, X, ShoppingBag, ArrowRight } from 'lucide-react';
import { Separator } from '../components/ui/separator';

export function Cart() {
  const { cart, updateCartQuantity, removeFromCart, cartTotal } = useStore();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-2xl text-center py-16">
          <ShoppingBag className="h-24 w-24 text-[#D9D9D9] mx-auto mb-6" />
          <h1 className="font-bebas text-4xl mb-4 tracking-wide">YOUR BAG IS EMPTY</h1>
          <p className="text-[#0C0C0C]/70 mb-8">Add some items to get started</p>
          <Link to="/shop">
            <Button className="bg-[#0C0C0C] text-[#F3F3F3] hover:bg-[#0C0C0C]/90">
              SHOP NOW
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const shipping = cartTotal > 100 ? 0 : 10;
  const total = cartTotal + shipping;

  return (
    <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="font-bebas text-4xl md:text-5xl mb-12 tracking-wide">YOUR BAG</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <div
                key={`${item.product.id}-${item.size}-${item.color}`}
                className="bg-white p-6 rounded flex gap-6"
              >
                <Link to={`/product/${item.product.id}`} className="flex-shrink-0">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-32 h-32 object-cover rounded"
                  />
                </Link>

                <div className="flex-1">
                  <div className="flex justify-between mb-2">
                    <Link to={`/product/${item.product.id}`}>
                      <h3 className="font-bebas text-xl tracking-wide hover:text-[#E6B325] transition-colors">
                        {item.product.name}
                      </h3>
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                      className="text-[#F05A28] hover:text-[#F05A28]/80"
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </div>

                  <p className="text-sm text-[#0C0C0C]/70 mb-4">
                    Size: {item.size} | Color: {item.color}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateCartQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-12 text-center">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateCartQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="font-bebas text-xl">${(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded sticky top-24">
              <h2 className="font-bebas text-2xl mb-6 tracking-wide">ORDER SUMMARY</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bebas text-xl">
                  <span>TOTAL</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {cartTotal < 100 && (
                <p className="text-sm text-[#0C0C0C]/70 mb-6">
                  Add ${(100 - cartTotal).toFixed(2)} more for free shipping
                </p>
              )}

              <Link to="/checkout">
                <Button className="w-full bg-[#0C0C0C] text-[#F3F3F3] hover:bg-[#0C0C0C]/90 h-12 mb-3">
                  PROCEED TO CHECKOUT
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>

              <Link to="/shop">
                <Button variant="outline" className="w-full h-12">
                  CONTINUE SHOPPING
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
