import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { getFeaturedProducts, getCategories } from '@/lib/data';
import ProductCard from '@/components/product-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const featuredProducts = getFeaturedProducts(8);
  const categories = getCategories();

  const modelImage = PlaceHolderImages.find(img => img.id === 'model_promo');

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Banner Section */}
      <section className="w-full">
        <div className="relative w-full aspect-[2/1] md:aspect-[3/1] overflow-hidden">
          <video
            src="https://res.cloudinary.com/dwuuyi0ta/video/upload/v1762351348/Untitled_video_-_Made_with_Clipchamp_cd9pcl.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-0 left-0 w-full h-full object-cover"
          >
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white p-4">
            <h2 className="text-4xl md:text-6xl font-headline italic mb-4">
              Timeless! Just Like you..
            </h2>
            <Button asChild size="lg">
              <Link href="/products">Shop Now</Link>
            </Button>
            <p className="absolute bottom-4 right-4 text-sm font-headline tracking-wider">
              Reya Jewellery
            </p>
          </div>
        </div>
      </section>
      
      {/* A Note For You Section */}
      <section className="bg-secondary">
        <div className="container mx-auto px-4 py-16">
            <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-3xl font-bold font-headline mb-4">A NOTE FOR YOU...</h2>
                <div className="prose prose-lg dark:prose-invert mx-auto text-muted-foreground space-y-6">
                    <p>Welcome to Reya, where we celebrate the quiet beauty of minimal jewellery—pieces that don’t shout for attention, but gently become a part of you. Each creation is thoughtfully designed and crafted with care, reflecting simplicity, elegance, and the essence of your unique style.</p>
                    <p>Whether you’re searching for an everyday essential, a meaningful gift, or a delicate piece to elevate your personal story, we are here to bring your vision to life. With timeless designs and non-tarnish craftsmanship, our jewellery is meant to be lived in, loved in, and remembered in.</p>
                    <p className="font-serif italic text-xl mt-8 text-foreground">-REYA JEWELLERS</p>
                </div>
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

      {/* The Moment Section */}
        <section className="bg-accent">
          <div className="container mx-auto px-4 py-16">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div className="relative aspect-[4/5] w-full max-w-sm mx-auto rounded-lg overflow-hidden">
                    {modelImage && (
                        <Image
                            src={modelImage.imageUrl}
                            alt={modelImage.description}
                            fill
                            className="object-cover"
                            data-ai-hint={modelImage.imageHint}
                        />
                    )}
                </div>
                <div className="space-y-6">
                     <h2 className="text-3xl font-serif italic text-primary">The Moment</h2>
                     <div className="prose lg:prose-lg text-muted-foreground">
                         <p>
                             There is a moment when jewellery becomes more than an accessory—when it feels like confidence resting softly on your skin.
                         </p>
                         <p>
                             At Reya, we design pieces that honour that moment. Minimal, warm, quietly radiant—made to live with you, not on you.
                         </p>
                         <p>
                             A touch of elegance for your every day, and a gift that speaks without needing words.
                         </p>
                     </div>
                </div>
            </div>
          </div>
        </section>

      {/* Shop by Category Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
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
                  <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-center">
                    <h3 className="font-headline text-2xl font-semibold text-white transition-transform duration-300 group-hover:-translate-y-2">
                      {category.name}
                    </h3>
                    <p className="text-white text-sm mt-1 opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                      View More
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
