import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AboutPage() {
    const aboutImage = PlaceHolderImages.find(img => img.id === 'about_us_banner');

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto space-y-12">
                 {aboutImage && (
                    <div className="relative aspect-[2/1] w-full rounded-lg overflow-hidden">
                        <Image
                            src={aboutImage.imageUrl}
                            alt={aboutImage.description}
                            fill
                            className="object-cover"
                            data-ai-hint={aboutImage.imageHint}
                        />
                    </div>
                )}
                <div className="space-y-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
                        About Reya Jewellery
                    </h1>
                    <div className="prose lg:prose-lg mx-auto text-muted-foreground">
                        <p>
                            Founded in 2024, Reya Jewellery was born from a passion for minimalist design and timeless elegance. We believe that fine jewellery should be accessible, wearable, and a part of your everyday story.
                        </p>
                        <p>
                            Our collections are thoughtfully designed in our studio and crafted with high-quality materials, including sterling silver and 18k gold plating. Each piece is a testament to simplicity, designed to be layered, stacked, and loved for years to come.
                        </p>
                        <p>
                            We are more than just a brand; we are a community that celebrates the modern soul—confident, graceful, and unapologetically authentic.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

    