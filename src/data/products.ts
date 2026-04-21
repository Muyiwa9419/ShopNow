export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Minimalist Analog Watch',
    description: 'A timeless timepiece featuring a clean white dial and a brushed stainless steel case. Perfect for any occasion.',
    price: 120,
    category: 'Accessories',
    image: 'https://picsum.photos/seed/watch/600/600',
    featured: true
  },
  {
    id: '2',
    name: 'Premium Cotton Tee',
    description: 'Crafted from 100% organic cotton, this tee offers unparalleled comfort and a perfect fit.',
    price: 35,
    category: 'Apparel',
    image: 'https://picsum.photos/seed/shirt/600/600',
    featured: true
  },
  {
    id: '3',
    name: 'Leather Messenger Bag',
    description: 'A durable and stylish bag made from genuine top-grain leather. Compact yet spacious enough for your essentials.',
    price: 180,
    category: 'Accessories',
    image: 'https://picsum.photos/seed/bag/600/600',
    featured: true
  },
  {
    id: '4',
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Experience pure sound with our advanced noise-cancelling technology and high-fidelity audio drivers.',
    price: 250,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/headphones/600/600',
    featured: true
  },
  {
    id: '5',
    name: 'Ceramic Pour-Over Coffee Dripper',
    description: 'Enhance your morning ritual with this elegant ceramic coffee dripper, designed for the perfect brew.',
    price: 45,
    category: 'Home',
    image: 'https://picsum.photos/seed/coffee/600/600'
  },
  {
    id: '6',
    name: 'Scented Soy Candle',
    description: 'Fill your space with the soothing aroma of sandalwood and bergamot. Hand-poured in a recycled glass jar.',
    price: 25,
    category: 'Home',
    image: 'https://picsum.photos/seed/candle/600/600'
  },
  {
    id: '7',
    name: 'Mechanical Keyboard',
    description: 'A compact 65% keyboard with hot-swappable switches and customizable RGB lighting for the ultimate typing experience.',
    price: 150,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/keyboard/600/600'
  },
  {
    id: '8',
    name: 'Denim Jacket',
    description: 'A classic staple made from heavy-weight raw denim. Designed to age beautifully with every wear.',
    price: 110,
    category: 'Apparel',
    image: 'https://picsum.photos/seed/denim/600/600'
  }
];
