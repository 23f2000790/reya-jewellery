import type { Product, Review, User, Category, Order } from './definitions';
import { PlaceHolderImages } from './placeholder-images';

let products: Product[] = [
  { id: '1', name: 'Aura Gold Ring', description: 'A beautifully simple gold-plated ring, perfect for everyday wear.', price: 2499, category: 'Rings', imageId: 'ring1', images: PlaceHolderImages.filter(p => p.id.startsWith('ring'))},
  { id: '2', name: 'Luna Silver Band', description: 'A classic sterling silver band with a polished finish.', price: 2199, category: 'Rings', imageId: 'ring2', images: PlaceHolderImages.filter(p => p.id.startsWith('ring'))},
  { id: '3', name: 'Starlight Pendant', description: 'A delicate gold chain featuring a star-shaped pendant.', price: 2999, category: 'Pendants', imageId: 'pendant1', images: PlaceHolderImages.filter(p => p.id.startsWith('pendant'))},
  { id: '4', name: 'Geo Bar Necklace', description: 'Minimalist silver necklace with a sleek bar pendant.', price: 2799, category: 'Pendants', imageId: 'pendant2', images: PlaceHolderImages.filter(p => p.id.startsWith('pendant'))},
  { id: '5', name: 'Helios Gold Bracelet', description: 'A fine gold chain bracelet that catches the light beautifully.', price: 3499, category: 'Bracelets', imageId: 'bracelet1', images: PlaceHolderImages.filter(p => p.id.startsWith('bracelet'))},
  { id: '6', name: 'Selene Silver Cuff', description: 'An elegant and adjustable silver cuff bracelet.', price: 3999, category: 'Bracelets', imageId: 'bracelet2', images: PlaceHolderImages.filter(p => p.id.startsWith('bracelet'))},
  { id: '7', name: 'Orbit Hoop Earrings', description: 'Classic gold-plated hoop earrings, a wardrobe staple.', price: 2299, category: 'Earrings', imageId: 'earring1', images: PlaceHolderImages.filter(p => p.id.startsWith('earring'))},
  { id: '8', name: 'Dewdrop Silver Studs', description: 'Simple and elegant silver stud earrings for a touch of shine.', price: 2099, category: 'Earrings', imageId: 'earring2', images: PlaceHolderImages.filter(p => p.id.startsWith('earring'))},
  { id: '9', name: 'Cosmo Ring', description: 'A textured gold band that adds a unique touch to any stack.', price: 2899, category: 'Rings', imageId: 'ring4', images: PlaceHolderImages.filter(p => p.id.startsWith('ring'))},
  { id: '10', name: 'Pearl Drop Pendant', description: 'A single freshwater pearl on a delicate silver chain.', price: 3199, category: 'Pendants', imageId: 'pendant3', images: PlaceHolderImages.filter(p => p.id.startsWith('pendant'))},
  { id: '11', name: 'Beaded Charm Bracelet', description: 'A fun and stylish beaded bracelet with a gold charm.', price: 2599, category: 'Bracelets', imageId: 'bracelet3', images: PlaceHolderImages.filter(p => p.id.startsWith('bracelet'))},
  { id: '12', name: 'Dangling Pearl Earrings', description: 'Elegant earrings featuring dangling freshwater pearls.', price: 4299, category: 'Earrings', imageId: 'earring3', images: PlaceHolderImages.filter(p => p.id.startsWith('earring'))},
];

let users: User[] = [
  { id: '1', username: 'reyaadmin2025', email: 'admin@reya.com', passwordHash: 'reyajewellerypass', role: 'admin' },
  { id: '2', username: 'janedoe', email: 'jane@example.com', passwordHash: 'password123', role: 'user' },
];

let reviews: Review[] = [
  { id: '1', productId: '1', author: 'Jane D.', rating: 5, text: "Absolutely stunning! It's so delicate and perfect for everyday wear. I haven't taken it off since I got it.", createdAt: '2023-10-15T10:00:00Z' },
  { id: '2', productId: '1', author: 'Sarah K.', rating: 4, text: "Very pretty ring. The gold plating is a lovely color. A bit thinner than I expected, but still beautiful.", createdAt: '2023-10-18T14:30:00Z' },
  { id: '3', productId: '7', author: 'Mike P.', rating: 5, text: "Bought these for my wife and she loves them. Perfect size and great quality for the price.", createdAt: '2023-11-01T09:00:00Z' },
];

let orders: Order[] = [
    {
      id: 'ord1',
      userId: '2',
      customerName: 'Jane Doe',
      customerEmail: 'jane@example.com',
      items: [{ productId: '1', name: 'Aura Gold Ring', quantity: 1, price: 2499 }],
      total: 2499,
      status: 'Delivered',
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
];


const categories: Category[] = [
  { id: 'cat1', name: 'Rings', imageId: 'cat_rings' },
  { id: 'cat2', name: 'Pendants', imageId: 'cat_pendants' },
  { id: 'cat3', name: 'Bracelets', imageId: 'cat_bracelets' },
  { id: 'cat4', name: 'Earrings', imageId: 'cat_earrings' },
];

// Product Functions
export const getProducts = () => products;
export const getProductById = (id: string) => products.find(p => p.id === id);
export const getProductsByCategory = (category: string) => products.filter(p => p.category.toLowerCase() === category.toLowerCase());
export const getFeaturedProducts = (count: number) => products.slice(0, count);
export const createProduct = (productData: Omit<Product, 'id' | 'images'>) => {
    const newProduct: Product = {
        ...productData,
        id: String(Date.now()),
        images: PlaceHolderImages.filter(p => p.id.includes(productData.category.slice(0, 4).toLowerCase())),
    };
    products.push(newProduct);
    return newProduct;
};
export const updateProduct = (id: string, updates: Partial<Product>) => {
    products = products.map(p => p.id === id ? { ...p, ...updates } : p);
    return products.find(p => p.id === id);
};
export const deleteProduct = (id: string) => {
    products = products.filter(p => p.id !== id);
    return true;
};


// Category Functions
export const getCategories = () => categories;

// Review Functions
export const getReviewsByProductId = (productId: string) => reviews.filter(r => r.productId === productId);

// User Functions
export const getUsers = () => users;
export const getUserById = (id: string) => users.find(u => u.id === id);
export const getUserByUsername = (username: string) => users.find(u => u.username === username);
export const createUser = (userData: Omit<User, 'id' | 'role'>) => {
    if(users.some(u => u.username === userData.username)) return null;
    const newUser: User = { ...userData, id: String(Date.now()), role: 'user' };
    users.push(newUser);
    return newUser;
};

// Order Functions
export const getOrders = () => orders;
export const createOrder = (orderData: Omit<Order, 'id'>) => {
    const newOrder: Order = { ...orderData, id: `ord${Date.now()}`};
    orders.unshift(newOrder);
    return newOrder;
};
