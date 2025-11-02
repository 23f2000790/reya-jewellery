import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { getFeaturedProducts, getCategories } from '@/lib/data';
import ProductCard from '@/components/product-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const featuredProducts = getFeaturedProducts(8);
  const categories = getCategories();

  // Find a suitable hero image from placeholders, e.g., a bracelet
  const heroImage = PlaceHolderImages.find(img => img.imageHint.includes('bracelet'));

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="bg-accent">
        <div className="container mx-auto grid md:grid-cols-2 items-center gap-8 px-4 py-12 md:py-24">
          <div className="space-y-4 text-center md:text-left">
            <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Elegance in Every Detail
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover our collection of minimalist gold and silver plated
              jewellery, crafted for the modern soul.
            </p>
            <Button asChild size="lg">
              <Link href="/products">Shop All</Link>
            </Button>
          </div>
          <div className="relative h-64 md:h-96 rounded-lg overflow-hidden">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
              />
            )}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container mx-auto px-4">
        <h2 className="font-headline text-3xl font-bold text-center mb-8">
          Featured Products
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Button asChild variant="outline">
            <Link href="/products">View All Products</Link>
          </Button>
        </div>
      </section>

      {/* Shop by Category Section */}
      <section className="container mx-auto px-4">
        <h2 className="font-headline text-3xl font-bold text-center mb-8">
          Shop By Category
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => {
            const categoryImage = PlaceHolderImages.find(
              (img) => img.id === category.imageId
            );
            return (
              <Link
                href={`/${category.name.toLowerCase()}`}
                key={category.id}
                className="group relative aspect-square overflow-hidden rounded-lg"
              >
                {categoryImage && (
                  <Image
                    src={categoryImage.imageUrl}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={categoryImage.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <h3 className="font-headline text-2xl font-semibold text-white">
                    {category.name}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
