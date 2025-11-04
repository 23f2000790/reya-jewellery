import type { Product, Review, User, Category, Order } from './definitions';
import { PlaceHolderImages } from './placeholder-images';

let products: Product[] = [
  { id: '1', name: 'Aura Gold Ring', description: 'A beautifully simple gold-plated ring, perfect for everyday wear.', price: 2499, category: 'Rings', imageUrl: 'https://images.unsplash.com/photo-1628926379890-ad25d3b6a566?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxqZXdlbGxlcnklMjByaW5nfGVufDB8fHx8MTc2MjA3OTg4MHww&ixlib=rb-4.1.0&q=80&w=1080', images: PlaceHolderImages.filter(p => ['ring1', 'ring2', 'ring3'].includes(p.id))},
  { id: '2', name: 'Luna Silver Band', description: 'A classic sterling silver band with a polished finish.', price: 2199, category: 'Rings', imageUrl: 'https://images.unsplash.com/photo-1749635705571-a262d6c6134c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxzaWx2ZXIlMjByaW5nfGVufDB8fHx8MTc2MTk5MTczM3ww&ixlib=rb-4.1.0&q=80&w=1080', images: PlaceHolderImages.filter(p => ['ring2', 'ring3', 'ring4'].includes(p.id))},
  { id: '3', name: 'Starlight Necklace', description: 'A delicate gold chain featuring a star-shaped pendant.', price: 2999, category: 'Necklaces', imageUrl: 'https://images.unsplash.com/photo-1610918122969-b6cbbc2bdc08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxnb2xkJTIwcGVuZGFudHxlbnwwfHx8fDE3NjE5Nzk1NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080', images: PlaceHolderImages.filter(p => ['pendant1', 'pendant2', 'pendant3'].includes(p.id))},
  { id: '4', name: 'Geo Bar Necklace', description: 'Minimalist silver necklace with a sleek bar pendant.', price: 2799, category: 'Necklaces', imageUrl: 'https://images.unsplash.com/photo-1636103952204-0b738c225264?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxzaWx2ZXIlMjBuZWNrbGFjZXxlbnwwfHx8fDE3NjE5ODE3NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080', images: PlaceHolderImages.filter(p => ['pendant2', 'pendant3', 'pendant4'].includes(p.id))},
  { id: '5', name: 'Helios Gold Bracelet', description: 'A fine gold chain bracelet that catches the light beautifully.', price: 3499, category: 'Bracelets', imageUrl: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxnb2xkJTIwYnJhY2VsZXR8ZW58MHx8fHwxNzYyMDYyMDUxfDA&ixlib=rb-4.1.0&q=80&w=1080', images: PlaceHolderImages.filter(p => ['bracelet1', 'bracelet2', 'bracelet3'].includes(p.id))},
  { id: '6', name: 'Selene Silver Cuff', description: 'An elegant and adjustable silver cuff bracelet.', price: 3999, category: 'Bracelets', imageUrl: 'https://images.unsplash.com/photo-1554901356-50cb9d8ea757?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxzaWx2ZXIlMjBjdWZmfGVufDB8fHx8MTc2MjA3OTg4MHww&ixlib=rb-4.1.0&q=80&w=1080', images: PlaceHolderImages.filter(p => ['bracelet2', 'bracelet3', 'bracelet4'].includes(p.id))},
  { id: '7', name: 'Orbit Hoop Earrings', description: 'Classic gold-plated hoop earrings, a wardrobe staple.', price: 2299, category: 'Earrings', imageUrl: 'https://images.unsplash.com/photo-1608779130178-9c2632a1837f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxnb2xkJTIwaG9vcHN8ZW58MHx8fHwxNzYyMDI0MDE2fDA&ixlib=rb-4.1.0&q=80&w=1080', images: PlaceHolderImages.filter(p => ['earring1', 'earring2', 'earring3'].includes(p.id))},
  { id: '8', name: 'Dewdrop Silver Studs', description: 'Simple and elegant silver stud earrings for a touch of shine.', price: 2099, category: 'Earrings', imageUrl: 'https://images.unsplash.com/photo-1461359618866-5a5bff23c9bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxzaWx2ZXIlMjBzdHVkc3xlbnwwfHx8fDE3NjIwNzk4ODB8MA&ixlib=rb-4.1.0&q=80&w=1080', images: PlaceHolderImages.filter(p => ['earring2', 'earring3', 'earring4'].includes(p.id))},
  { id: '9', name: 'Cosmo Ring', description: 'A textured gold band that adds a unique touch to any stack.', price: 2899, category: 'Rings', imageUrl: 'https://images.unsplash.com/photo-1567523977592-7959bc5df51e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxnb2xkJTIwYmFuZHxlbnwwfHx8fDE3NjIwMjQwMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080', images: PlaceHolderImages.filter(p => ['ring1', 'ring3', 'ring4'].includes(p.id))},
  { id: '10', name: 'Pearl Drop Necklace', description: 'A single freshwater pearl on a delicate silver chain.', price: 3199, category: 'Necklaces', imageUrl: 'https://images.unsplash.com/photo-1604303307920-e8823eb14fa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxwZWFybCUyMG5lY2tsYWNlfGVufDB8fHx8MTc2MjA3NDgwNnww&ixlib=rb-4.1.0&q=80&w=1080', images: PlaceHolderImages.filter(p => ['pendant1', 'pendant2', 'pendant4'].includes(p.id))},
  { id: '11', name: 'Beaded Charm Bracelet', description: 'A fun and stylish beaded bracelet with a gold charm.', price: 2599, category: 'Bracelets', imageUrl: 'https://images.unsplash.com/photo-1699532921303-6c51bc2b547d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxiZWFkZWQlMjBicmFjZWxldHxlbnwwfHx8fDE3NjE5OTE3MjR8MA&ixlib=rb-4.1.0&q=80&w=1080', images: PlaceHolderImages.filter(p => ['bracelet1', 'bracelet2', 'bracelet4'].includes(p.id))},
  { id: '12', name: 'Dangling Pearl Earrings', description: 'Elegant earrings featuring dangling freshwater pearls.', price: 4299, category: 'Earrings', imageUrl: 'https://images.unsplash.com/photo-1704957205144-299bbf127891?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxwZWFybCUyMGVhcnJpbmdzfGVufDB8fHx8MTc2MTk4Mjk0OXww&ixlib=rb-4.1.0&q=80&w=1080', images: PlaceHolderImages.filter(p => ['earring1', 'earring3', 'earring4'].includes(p.id))},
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
  { id: 'cat2', name: 'Necklaces', imageId: 'cat_pendants' },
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
export const getReviewsByProductId = (productId: string) => reviews.filter(r => r.productId === productId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
export const addReview = (reviewData: Omit<Review, 'id' | 'createdAt'>) => {
    const newReview: Review = {
        ...reviewData,
        id: String(Date.now()),
        createdAt: new Date().toISOString(),
    };
    reviews.unshift(newReview);
    return newReview;
};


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
