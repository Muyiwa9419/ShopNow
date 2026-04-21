import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import { motion } from 'motion/react';

export default function Home() {
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);

  return (
    <div className="flex flex-col outline-none">
      {/* Hero Section */}
      <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-slate-50">
        <div className="container relative z-10 mx-auto px-4 py-24 md:px-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">
                Elevate Your <span className="text-primary">Everyday</span> Essentials
              </h1>
              <p className="mt-6 text-xl text-muted-foreground">
                A curated selection of premium products designed for modern life. 
                Experience the perfect blend of form and function.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link to="/shop">
                  <Button size="lg" className="rounded-full px-8">
                    Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/shop">
                  <Button variant="outline" size="lg" className="rounded-full px-8">
                    View Collections
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="absolute right-0 top-0 hidden h-full w-1/2 md:block">
          <img
            src="https://picsum.photos/seed/hero/1200/1200?blur=1"
            alt="Hero"
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-slate-50/20 to-transparent" />
        </div>
      </section>

      {/* Benefits Section */}
      <section className="border-y bg-background py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Truck className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold">Free Shipping</h4>
                <p className="text-sm text-muted-foreground">On orders over $100</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold">Secure Payment</h4>
                <p className="text-sm text-muted-foreground">100% secure checkout</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <RefreshCw className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold">Free Returns</h4>
                <p className="text-sm text-muted-foreground">30-day money back</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Star className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold">Premium Quality</h4>
                <p className="text-sm text-muted-foreground">Curated premium brands</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Featured Collection</h2>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              Explore our top-selling items this month. High-quality craftsmanship meets modern design.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-16 flex justify-center">
            <Link to="/shop">
              <Button variant="outline" size="lg" className="rounded-full">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative flex h-[400px] items-center justify-center overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/newsletter/1920/1080?grayscale&blur=2"
            alt="Newsletter Background"
            className="h-full w-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center md:px-8">
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Join the Club</h2>
          <p className="mt-4 text-lg opacity-90">
            Subscribe to our newsletter and get 10% off your first order.
          </p>
          <div className="mx-auto mt-8 flex max-w-md items-center gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex h-11 w-full rounded-full border border-background/20 bg-background/10 px-4 py-2 text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary-foreground/50"
            />
            <Button variant="secondary" size="lg" className="rounded-full px-8">
              Join Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
