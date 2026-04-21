import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Shop() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mx-auto px-4 py-12 md:px-8">
      <div className="mb-12 flex flex-col items-center justify-between gap-6 md:flex-row">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Our Collection</h1>
          <p className="mt-2 text-muted-foreground">Discover premium essentials for your lifestyle.</p>
        </div>
        <div className="flex w-full items-center gap-4 md:w-auto">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon">
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mb-8 overflow-x-auto pb-4">
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
          <TabsList className="inline-flex w-auto bg-transparent p-0">
            {categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="rounded-full px-6 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="col-span-full flex h-60 flex-col items-center justify-center space-y-4 text-center">
            <Search className="h-12 w-12 text-muted-foreground opacity-20" />
            <h3 className="text-xl font-semibold">No products found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filter to find what you're looking for.</p>
            <Button variant="link" onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}>
              Clear all filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
