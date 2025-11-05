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
                        <h2 className="text-2xl font-serif italic text-primary">The Moment</h2>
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
        </div>
    );
}
