export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  prime: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Laptop Gaming",
    price: 1299.99,
    originalPrice: 1599.99,
    category: "Electrónica",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
    description: "Laptop potente para gaming y diseño",
    rating: 4.5,
    reviews: 328,
    inStock: true,
    prime: true
  },
  {
    id: 2,
    name: "Auriculares Inalámbricos",
    price: 89.99,
    originalPrice: 119.99,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    description: "Auriculares con cancelación de ruido",
    rating: 4.8,
    reviews: 1250,
    inStock: true,
    prime: true
  },
  {
    id: 3,
    name: "Smartwatch",
    price: 199.99,
    originalPrice: 249.99,
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    description: "Reloj inteligente con múltiples funciones",
    rating: 4.6,
    reviews: 892,
    inStock: true,
    prime: true
  },
  {
    id: 4,
    name: "Cámara Digital",
    price: 749.99,
    originalPrice: 899.99,
    category: "Fotografía",
    image: "https://images.unsplash.com/photo-1612198188060-c7401a6b98b2?w=400",
    description: "Cámara profesional 4K",
    rating: 4.7,
    reviews: 456,
    inStock: true,
    prime: false
  },
  {
    id: 5,
    name: "Tablet 10 pulgadas",
    price: 449.99,
    originalPrice: 549.99,
    category: "Electrónica",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400",
    description: "Tablet versátil para trabajo y entretenimiento",
    rating: 4.4,
    reviews: 678,
    inStock: true,
    prime: true
  },
  {
    id: 6,
    name: "Mouse Gaming",
    price: 59.99,
    originalPrice: 79.99,
    category: "Accesorios",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400",
    description: "Mouse óptico con 8000 DPI",
    rating: 4.9,
    reviews: 2100,
    inStock: true,
    prime: true
  },
  {
    id: 7,
    name: "Teclado Mecánico",
    price: 129.99,
    originalPrice: 169.99,
    category: "Accesorios",
    image: "https://images.unsplash.com/photo-1587829191301-dc798b83add3?w=400",
    description: "Teclado mecánico RGB compacto",
    rating: 4.7,
    reviews: 1540,
    inStock: true,
    prime: true
  },
  {
    id: 8,
    name: "Monitor 4K",
    price: 399.99,
    originalPrice: 499.99,
    category: "Electrónica",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
    description: "Monitor 4K ultra HD 27 pulgadas",
    rating: 4.5,
    reviews: 834,
    inStock: true,
    prime: false
  }
];
