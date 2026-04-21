import { useCartStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Separator } from '@/components/ui/separator';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

export default function Cart() {
  const { items, removeItem, updateQuantity, total } = useCartStore();

  const handleCheckout = () => {
    toast.info("Checkout process is not implemented in this demo.");
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 text-center md:px-8">
        <div className="mb-6 rounded-full bg-muted p-8">
          <ShoppingBag className="h-12 w-12 text-muted-foreground" />
        </div>
        <h2 className="text-3xl font-bold tracking-tight">Your cart is empty</h2>
        <p className="mt-2 max-w-sm text-muted-foreground">
          Looks like you haven't added anything to your cart yet. 
          Start shopping and find something you love!
        </p>
        <Link to="/shop" className="mt-8">
          <Button size="lg" className="rounded-full px-8">
            <ArrowLeft className="mr-2 h-4 w-4" /> Start Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 md:px-8">
      <h1 className="text-4xl font-bold tracking-tight">Shopping Cart</h1>
      <p className="mt-2 text-muted-foreground">Review and manage your selected items.</p>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-3">
        {/* Cart Items List */}
        <div className="lg:col-span-2">
          <div className="flex flex-col space-y-6">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col space-y-4 rounded-xl border bg-card p-4 sm:flex-row sm:items-center sm:space-x-6 sm:space-y-0"
                >
                  <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold md:text-lg">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.category}</p>
                      </div>
                      <p className="font-bold md:text-lg">${item.price.toFixed(2)}</p>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center space-x-1 rounded-full border bg-muted/50 p-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-full"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-full"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-destructive"
                        onClick={() => {
                          removeItem(item.id);
                          toast.error(`${item.name} removed from cart`);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="text-xl font-bold">Order Summary</h2>
            <div className="mt-6 space-y-4">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>Calculated at next step</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Tax</span>
                <span>Calculated at next step</span>
              </div>
              <Separator />
              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <Button size="lg" className="mt-8 w-full rounded-full text-lg" onClick={handleCheckout}>
              Proceed to Checkout
            </Button>

            <div className="mt-6 space-y-4">
              <div className="flex items-center space-x-3 rounded-lg border bg-muted/30 p-3">
                <ShieldCheck className="h-5 w-5 text-green-600" />
                <span className="text-xs text-muted-foreground">
                  Your payment is strictly secured with 256-bit SSL encryption.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
