import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { getFeaturedProducts, getCategories } from '@/lib/data';
import ProductCard from '@/components/product-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const featuredProducts = getFeaturedProducts(8);
  const categories = getCategories();

  const heroImage = PlaceHolderImages.find(img => img.id === 'promo_banner_1');

  return (
    <div className="space-y-16">
      {/* Hero Banner Section */}
      <section className="w-full">
        {heroImage && (
          <div className="relative w-full aspect-[2.5/1] md:aspect-[3/1]">
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          </div>
        )}
      </section>
      
      {/* Our Story Section */}
      <section className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold font-headline mb-4">Our Story — Reya</h2>
              <div className="prose prose-lg dark:prose-invert mx-auto text-muted-foreground space-y-6">
                  <p className="italic">In a world that often praises the extravagant, Reya was created to honor the beauty of the understated.</p>
                  <p>We believe jewellery is not simply worn. It becomes an intimate expression of who you are. A quiet reflection of your grace, your softness, your steadiness, your light.</p>
                  <p>Our journey begins with simplicity. The gentle shimmer of a dainty gold plated necklace resting against the skin. The ease of silver plated minimal earrings that feel like second nature. The soft harmony of stackable minimal rings that build your story through layers. The delicate chain you reach for without thinking. The tiny pearl pendant that feels like a secret only you know.</p>
                  <p className="font-semibold text-foreground">Minimal is not less. Minimal is clarity. Presence refined.</p>
                  <p>Each piece is designed as everyday wear jewellery that moves with you. From morning routines and office corridors to warm evenings and unplanned laughter. Jewellery that is effortless, enduring, and quietly confident.</p>
                  <p>Our creations include layered chain necklaces meant to be collected over time, mixed metal jewellery that encourages personal expression, and minimal statement earrings that speak gently yet leave a lasting impression. We craft non tarnish jewellery to be lived in, loved in, remembered in.</p>
                  <p>Reya is for those who understand that elegance does not demand attention. It invites it.</p>
                  <p className="italic text-xl font-serif mt-8 text-foreground">It is not about being noticed.<br/>It is about being felt.<br/>Not for what you wear, but for how you carry yourself in it.</p>
                  <p className="mt-8 font-semibold">Welcome to Reya.<br/>Where simplicity becomes language.<br/>Where jewellery becomes memory.<br/>Where minimal becomes timeless.</p>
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
