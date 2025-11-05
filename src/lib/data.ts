import type { Product, Review, User, Category, Order } from './definitions';
import { PlaceHolderImages } from './placeholder-images';

let products: Product[] = [
  { id: '1', name: 'Aura Heart Trio Ring', description: 'This bold, gold tarnish free ring features a chic twisted design that instantly elevates any outfit. Wear it solo for a clean, modern look that transitions seamlessly from the office to a cocktail night, offering true affordable luxury.', price: 2499, category: 'Rings', imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762269862/1st_image_ring_g5zpjk.jpg', images: PlaceHolderImages.filter(p => ['aura_heart_trio_main', 'aura_heart_trio_child1', 'aura_heart_trio_child2', 'aura_heart_trio_child3'].includes(p.id))},
  { id: '2', name: 'Reya Essential Stack Set', description: "This beautiful, dainty ring features a delicate cluster of crystals, giving it a classic, elegant finish. It's ideal for stacking with other fine rings or wearing alone for a subtle sparkle, fitting perfectly into the minimalist stacking rings trend", price: 2199, category: 'Rings', imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762269862/3rd_imnage_ring_outer_mlwhlk.jpg', images: PlaceHolderImages.filter(p => ['reya_stack_main', 'reya_stack_2', 'reya_stack_3', 'reya_stack_4', 'reya_stack_5'].includes(p.id))},
  { id: '3', name: 'The Stella Necklace', description: 'A stunning dainty gold plated necklace featuring a vibrant emerald colour pendant. This elegant piece of non tarnish jewellery is perfect for everyday glamour.', price: 2999, category: 'Necklaces', imageUrl: 'https://res.cloudinary.com/dsqdyzxaa/image/upload/v1762338447/WhatsApp_Image_2025-11-05_at_15.52.06_1f6245e8_iph9n3.jpg', images: PlaceHolderImages.filter(p => ['stella_necklace_main', 'stella_necklace_2', 'stella_necklace_3'].includes(p.id))},
  { id: '4', name: 'The Boundless Heart', description: 'A dainty gold plated heart necklace that adds a minimal, timeless charm — perfect for everyday wear or gifting.', price: 2799, category: 'Necklaces', imageUrl: 'https://res.cloudinary.com/dsqdyzxaa/image/upload/v1762339056/WhatsApp_Image_2025-11-05_at_15.52.07_6a6f1e80_fq7rau.jpg', images: PlaceHolderImages.filter(p => ['boundless_heart_main', 'boundless_heart_2', 'boundless_heart_3'].includes(p.id))},
  { id: '5', name: 'Helios Gold Bracelet', description: "A timeless non-tarnish gold chain bracelet crafted with bold oval links for a sleek, everyday statement. Designed to stay shiny and durable, this anti-tarnish bracelet adds effortless elegance to any look.", price: 3499, category: 'Bracelets', imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762268693/1st_braclet_otgnuu.png', images: PlaceHolderImages.filter(p => ['helios_main', 'helios_child_1', 'helios_child_2'].includes(p.id))},
  { id: '8', name: 'Classic Trio Earrings', description: 'A timeless set of two hoops and one dainty stud — crafted as premium non-tarnish jewellery for lasting sparkle and everyday elegance.', price: 2099, category: 'Earrings', imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762322036/cover_w8abvt.jpg', images: PlaceHolderImages.filter(p => ['classic_trio_main', 'classic_trio_2', 'classic_trio_3'].includes(p.id))},
  { id: '9', name: 'Celeste Trio Set', description: 'This elegant ring showcases a gorgeous, flowing vine or leaf-inspired design, perfect for adding a touch of romance to your look.', price: 2899, category: 'Rings', imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762269862/2nd_image_ring_out_xcc6lw.jpg', images: PlaceHolderImages.filter(p => ['celeste_trio_main', 'celeste_trio_2', 'celeste_trio_3', 'celeste_trio_4'].includes(p.id))},
  { id: '12', name: 'Gold Plated Hoop Earrings', description: 'Effortlessly stylish gold plated hoops, crafted as premium non tarnish jewellery. These anti tarnish earrings offer lasting sparkle and a sleek look for daily wear.', price: 4299, category: 'Earrings', imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762322769/cover2_hchr8r.jpg', images: PlaceHolderImages.filter(p => ['gold_hoop_main', 'gold_hoop_2', 'gold_hoop_3'].includes(p.id))},
  { id: '13', name: 'Diamond Gold Bracelet', description: "A minimalist non-tarnish gold bracelet featuring a sleek half-chain, half-solid design for an elegant everyday look. Lightweight, durable, and anti-tarnish—perfect for effortless styling.", price: 3299, category: 'Bracelets', imageUrl: 'https://res.cloudinary.com/dnzudjm0y/image/upload/v1762265528/photo_2025-11-04_19-22-03_o13qqt.jpg', images: PlaceHolderImages.filter(p => ['bracelet_dm_main', 'bracelet_dm_child', 'diamond_gold_child_2'].includes(p.id))},
  { id: '14', name: 'Gold Slim Bracelet', description: "Make every moment unforgettable with Reya’s signature gifting boxes—luxuriously wrapped, elegantly curated, and ready to impress. Perfect for birthdays, anniversaries, and every occasion worth celebrating.", price: 4599, category: 'Bracelets', imageUrl: 'https://res.cloudinary.com/dnzudjm0y/image/upload/v1762265701/photo_2025-11-04_19-44-01_zcf8fx.jpg', images: PlaceHolderImages.filter(p => ['bracelet_gold_slim_main', 'bracelet_gold_slim_child', 'gold_slim_child_2'].includes(p.id))},
  { id: '15', name: 'Silver Dangler Hoop Earrings', description: 'Elegant and minimal, these silver plated hoops feature a dainty charm for subtle sparkle. Crafted from hypoallergenic, non-tarnishing material — perfect for sensitive skin and daily wear.', price: 2399, category: 'Earrings', imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762323114/cover_3_j5v9u3.jpg', images: PlaceHolderImages.filter(p => ['silver_dangler_main', 'silver_dangler_2', 'silver_dangler_3'].includes(p.id))},
  { id: '16', name: 'The Clarity Stack', price: 2499, category: 'Necklaces', description: 'A stylish layered chain necklace designed for modern elegance — non-tarnish and perfect for effortless layering.', imageUrl: 'https://res.cloudinary.com/dsqdyzxaa/image/upload/v1762339056/WhatsApp_Image_2025-11-05_at_15.52.07_6a6f1e80_fq7rau.jpg', images: PlaceHolderImages.filter(p => ['clarity_stack_main', 'clarity_stack_2', 'clarity_stack_3'].includes(p.id)) }
];

let users: User[] = [
  { id: '1', username: 'reyaadmin2025', email: 'admin@reya.com', passwordHash: 'reyajewellerypass', role: 'admin' },
  { id: '2', username: 'janedoe', email: 'jane@example.com', passwordHash: 'password123', role: 'user' },
];

let reviews: Review[] = [
  { id: '1', productId: '1', author: 'Jane D.', rating: 5, text: "Absolutely stunning! It's so delicate and perfect for everyday wear. I haven't taken it off since I got it.", createdAt: '2023-10-15T10:00:00Z' },
  { id: '2', productId: '1', author: 'Sarah K.', rating: 4, text: "Very pretty ring. The gold plating is a lovely color. A bit thinner than I expected, but still beautiful.", createdAt: '2023-10-18T14:30:00Z' },
  { id: '3', productId: '7', author: 'Mike P.', rating: 5, text: "Bought these for my wife and she loves them. Perfect size and great quality for the price.", createdAt: '2023-11-01T09:00:00Z' },
  { id: '4', productId: '16', author: 'Emily R.', rating: 5, text: "Love this layered necklace! It's so chic and goes with everything. I get compliments every time I wear it.", createdAt: '2023-12-05T11:00:00Z' },
  { id: '5', productId: '16', author: 'Jessica B.', rating: 4, text: "Beautiful necklace, and it doesn't tarnish. The clasp is a little tricky, but overall it's a great piece.", createdAt: '2023-12-10T18:00:00Z' },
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
