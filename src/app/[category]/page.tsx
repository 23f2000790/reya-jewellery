import { getProductsByCategory, getCategories } from '@/lib/data';
import ProductCard from '@/components/product-card';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const categories = getCategories();
  return categories.map((category) => ({
    category: category.name.toLowerCase(),
  }));
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const { category } = params;
  const validCategories = getCategories().map(c => c.name.toLowerCase());
  
  if (!validCategories.includes(category)) {
    notFound();
  }

  const products = getProductsByCategory(category);
  const categoryName = category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold font-headline mb-8 text-center">
        {categoryName}
      </h1>
      <div className="flex justify-center">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
