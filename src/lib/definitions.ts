export type PlaceHolderImage = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
}

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Rings' | 'Necklaces' | 'Bracelets' | 'Earrings';
  imageUrl: string;
  images: PlaceHolderImage[];
};

export type Category = {
    id: string;
    name: 'Rings' | 'Necklaces' | 'Bracelets' | 'Earrings';
    imageId: string;
}

export type Review = {
  id: string;
  productId: string;
  author: string;
  rating: number; // 1 to 5
  text: string;
  createdAt: string; // ISO date string
};

export type User = {
  id: string;
  username: string;
  email: string;
  passwordHash: string; // In a real app, never store plain passwords
  role: 'user' | 'admin';
};

export type OrderItem = {
  productId: string;
  name: string;
  quantity: number;
  price: number;
};

export type Order = {
  id: string;
  userId?: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered';
  createdAt: string; // ISO date string
};

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
};
