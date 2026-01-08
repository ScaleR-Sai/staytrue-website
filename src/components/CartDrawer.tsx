import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import { useCartStore } from '../lib/store';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, getTotal } = useCartStore();

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 z-50 animate-fade-in"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[var(--color-primary-black)] z-50 shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[var(--color-ash-grey)]/10">
          <h2 className="heading-display text-2xl">Your Cart</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close cart"
          >
            <X className="size-6" />
          </Button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-[var(--color-ash-grey)] mb-4">Your cart is empty</p>
              <Button
                onClick={() => {
                  onClose();
                  window.location.href = '/shop';
                }}
                className="bg-[var(--color-street-gold)] text-[var(--color-primary-black)] hover:bg-[var(--color-street-gold)]/90"
              >
                Start Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  className="flex gap-4"
                >
                  {/* Product Image */}
                  <div className="w-24 h-24 bg-[var(--color-ash-grey)]/10 rounded overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={`https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=200&h=200&fit=crop`}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="truncate mb-1">{item.product.name}</h3>
                    <p className="text-sm text-[var(--color-ash-grey)] mb-2">
                      {item.color} / {item.size}
                    </p>
                    <p className="text-[var(--color-street-gold)]">
                      ${item.product.price.toFixed(2)}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-3">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 border-[var(--color-ash-grey)]/20"
                        onClick={() => {
                          if (item.quantity > 1) {
                            updateQuantity(
                              item.product.id,
                              item.size,
                              item.color,
                              item.quantity - 1
                            );
                          }
                        }}
                      >
                        <Minus className="size-3" />
                      </Button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 border-[var(--color-ash-grey)]/20"
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.size,
                            item.color,
                            item.quantity + 1
                          )
                        }
                      >
                        <Plus className="size-3" />
                      </Button>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() =>
                      removeItem(item.product.id, item.size, item.color)
                    }
                    className="text-[var(--color-ash-grey)] hover:text-red-500"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[var(--color-ash-grey)]/10 p-6 space-y-4">
            <div className="flex justify-between items-center text-lg">
              <span>Subtotal:</span>
              <span className="heading-display text-2xl">
                ${getTotal().toFixed(2)}
              </span>
            </div>
            <Button
              className="w-full bg-[var(--color-street-gold)] text-[var(--color-primary-black)] hover:bg-[var(--color-street-gold)]/90 h-12"
              onClick={() => {
                window.location.href = '/checkout';
              }}
            >
              Checkout
            </Button>
            <Button
              variant="outline"
              className="w-full border-[var(--color-ash-grey)]/20"
              onClick={() => {
                window.location.href = '/cart';
              }}
            >
              View Cart
            </Button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slide-in-right {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
