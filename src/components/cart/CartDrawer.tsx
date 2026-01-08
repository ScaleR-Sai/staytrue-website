import { Link } from 'react-router-dom';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useStore } from '../../contexts/StoreContext';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '../ui/sheet';
import { Separator } from '../ui/separator';

export function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, updateCartQuantity, removeFromCart, cartTotal } = useStore();

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent side="right" className="w-full sm:max-w-lg bg-[#F3F3F3] p-0 flex flex-col">
        <SheetHeader className="px-6 py-4 border-b border-[#0C0C0C]/10">
          <SheetTitle className="font-bebas text-2xl tracking-wide flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            YOUR BAG ({cart.length})
          </SheetTitle>
          <SheetDescription className="sr-only">
            Review and manage items in your shopping cart
          </SheetDescription>
        </SheetHeader>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <ShoppingBag className="h-16 w-16 text-[#D9D9D9] mb-4" />
            <h3 className="font-bebas text-xl mb-2">YOUR BAG IS EMPTY</h3>
            <p className="text-[#0C0C0C]/70 mb-6">Add some items to get started</p>
            <Button
              onClick={() => setIsCartOpen(false)}
              className="bg-[#0C0C0C] text-[#F3F3F3] hover:bg-[#0C0C0C]/90"
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex gap-4 bg-white p-4 rounded">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-24 h-24 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h4 className="font-bebas tracking-wide">{item.product.name}</h4>
                      <p className="text-sm text-[#0C0C0C]/70">
                        Size: {item.size} | Color: {item.color}
                      </p>
                      <p className="font-bebas text-lg mt-1">${item.product.price}</p>
                      
                      <div className="flex items-center gap-2 mt-3">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateCartQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateCartQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="ml-auto text-[#F05A28] hover:text-[#F05A28]/80"
                          onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[#0C0C0C]/10 p-6 space-y-4 bg-white">
              <div className="flex justify-between items-center">
                <span className="font-bebas text-lg">SUBTOTAL</span>
                <span className="font-bebas text-xl">${cartTotal.toFixed(2)}</span>
              </div>
              
              <Separator />
              
              <p className="text-sm text-[#0C0C0C]/70">
                Shipping and taxes calculated at checkout
              </p>
              
              <div className="space-y-2">
                <Link to="/checkout" onClick={() => setIsCartOpen(false)}>
                  <Button className="w-full bg-[#0C0C0C] text-[#F3F3F3] hover:bg-[#0C0C0C]/90 h-12">
                    CHECKOUT
                  </Button>
                </Link>
                <Link to="/cart" onClick={() => setIsCartOpen(false)}>
                  <Button variant="outline" className="w-full h-12">
                    VIEW BAG
                  </Button>
                </Link>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}