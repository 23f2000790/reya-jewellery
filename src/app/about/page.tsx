import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AboutPage() {
    const aboutImage = PlaceHolderImages.find(img => img.imageHint.includes('jewellery'));

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-4">
                        <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
                            About Reya Jewellery
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            Founded in 2024, Reya Jewellery was born from a passion for minimalist design and timeless elegance. We believe that fine jewellery should be accessible, wearable, and a part of your everyday story.
                        </p>
                        <p className="text-muted-foreground">
                            Our collections are thoughtfully designed in our studio and crafted with high-quality materials, including sterling silver and 18k gold plating. Each piece is a testament to simplicity, designed to be layered, stacked, and loved for years to come.
                        </p>
                        <p className="text-muted-foreground">
                            We are more than just a brand; we are a community that celebrates the modern soul—confident, graceful, and unapologetically authentic.
                        </p>
                    </div>
                    <div className="relative aspect-square rounded-lg overflow-hidden">
                        {aboutImage && (
                            <Image
                                src={aboutImage.imageUrl}
                                alt="Reya Jewellery collection"
                                fill
                                className="object-cover"
                                data-ai-hint={aboutImage.imageHint}
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
