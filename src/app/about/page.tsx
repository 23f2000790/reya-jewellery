import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AboutPage() {
    const aboutImage = PlaceHolderImages.find(img => img.id === 'about_us_banner');

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="max-w-5xl mx-auto">
                <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                    {aboutImage && (
                        <div className="relative aspect-square w-full rounded-lg overflow-hidden">
                            <Image
                                src={aboutImage.imageUrl}
                                alt={aboutImage.description}
                                fill
                                className="object-cover"
                                data-ai-hint={aboutImage.imageHint}
                            />
                        </div>
                    )}
                    <div className="space-y-6">
                         <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
                            About Reya Jewellery
                        </h1>
                        <div className="prose lg:prose-lg text-muted-foreground">
                            <p>
                                Reya was born from a simple belief: elegance lives in the quiet details.
                                In a world that often celebrates the extravagant, we create jewellery that speaks softly—minimal, refined, and deeply personal.
                            </p>
                            <p>
                                Every piece is designed to feel like second nature, crafted with intention and made to move with you through every chapter of your life.
                                From delicate chains to timeless everyday essentials, our jewellery is meant to be worn, lived in, and remembered.
                            </p>
                            <p>
                                At Reya, minimal is not a trend.
                                It is a language—one that expresses grace, presence, and the beauty of being effortlessly yourself.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
