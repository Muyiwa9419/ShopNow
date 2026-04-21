import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '@/data/products';
import { useCartStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ChevronLeft, ShoppingCart, Star, Share2, Heart, Shield, Truck, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'motion/react';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const addItem = useCartStore((state) => state.addItem);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 py-24">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Button onClick={() => navigate('/shop')}>Back to Shop</Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product);
    toast.success(`${product.name} added to cart`);
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container mx-auto px-4 py-12 md:px-8">
      <Link to="/shop" className="mb-8 inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary">
        <ChevronLeft className="mr-1 h-4 w-4" /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Product Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-2xl bg-muted"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover aspect-square"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Product Info */}
        <div className="flex flex-col space-y-8">
          <div className="space-y-4">
            <Badge variant="outline" className="rounded-full">
              {product.category}
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{product.name}</h1>
            <div className="flex items-center space-x-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">(4.9 • 120 reviews)</span>
            </div>
            <p className="text-2xl font-bold md:text-3xl">${product.price.toFixed(2)}</p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {product.description}
            </p>
          </div>

          <Separator />

          <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
            <Button size="lg" className="h-14 flex-1 rounded-full text-lg" onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
            </Button>
            <Button size="icon" variant="outline" className="h-14 w-14 rounded-full">
              <Heart className="h-6 w-6" />
            </Button>
            <Button size="icon" variant="outline" className="h-14 w-14 rounded-full">
              <Share2 className="h-6 w-6" />
            </Button>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 gap-4 border-t pt-8 md:grid-cols-3">
            <div className="flex items-center space-x-3">
              <Truck className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Free Delivery</span>
            </div>
            <div className="flex items-center space-x-3">
              <RefreshCw className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">30 Days Returns</span>
            </div>
            <div className="flex items-center space-x-3">
              <Shield className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">2 Year Warranty</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products - Simplified for now */}
      {relatedProducts.length > 0 && (
        <div className="mt-24 space-y-8">
          <h2 className="text-3xl font-bold tracking-tight">You might also like</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((p) => (
                <Link key={p.id} to={`/product/${p.id}`} className="group">
                    <div className="aspect-square overflow-hidden rounded-xl bg-muted">
                        <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                    </div>
                    <div className="mt-4">
                        <h3 className="font-semibold">{p.name}</h3>
                        <p className="text-muted-foreground">${p.price.toFixed(2)}</p>
                    </div>
                </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
