import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-slate-50">
      <div className="container mx-auto px-4 py-24 md:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="flex flex-col space-y-6">
            <Link to="/" className="text-xl font-bold tracking-tighter">SWIFTSHOP</Link>
            <p className="max-w-xs text-muted-foreground">
              Sourcing the finest products for the modern aesthetic. Quality you can feel, design you can see.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 font-bold uppercase tracking-wider text-sm">Shop</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><Link to="/shop" className="hover:text-primary transition-colors">All Products</Link></li>
              <li><Link to="/shop?category=Apparel" className="hover:text-primary transition-colors">Apparel</Link></li>
              <li><Link to="/shop?category=Accessories" className="hover:text-primary transition-colors">Accessories</Link></li>
              <li><Link to="/shop?category=Electronics" className="hover:text-primary transition-colors">Electronics</Link></li>
              <li><Link to="/shop?category=Home" className="hover:text-primary transition-colors">Home & Living</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 font-bold uppercase tracking-wider text-sm">Customer Service</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Warranty</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 font-bold uppercase tracking-wider text-sm">Our Store</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-20 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} SwiftShop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
