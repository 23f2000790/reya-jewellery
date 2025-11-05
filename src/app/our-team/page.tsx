import Image from 'next/image';

const teamMembers = [
    {
        name: 'Kratika Bansal',
        imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762352160/WhatsApp_Image_2025-11-05_at_18.00.48_c1ea013f_-_Copy_whyzdk.jpg',
        imageHint: 'professional headshot'
    },
    {
        name: 'Anushka Sainani',
        imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762352159/IMG-20251105-WA0053_-_Copy_f1k5rl.jpg',
        imageHint: 'professional headshot'
    },
    {
        name: 'Lucky Sawal',
        imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762352159/IMG-20251105-WA0055_hrydev.jpg',
        imageHint: 'professional headshot'
    },
    {
        name: 'Vishesh Agarwal',
        imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762346945/WhatsApp_Image_2025-11-05_at_16.46.17_3d787afa_ekcrix.jpg',
        imageHint: 'professional headshot'
    },
    {
        name: 'Ishan Khandelwal',
        imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762352159/IMG-20251105-WA0049_-_Copy_ubhuqc.jpg',
        imageHint: 'professional headshot'
    },
    {
        name: 'Sarvagya Gupta',
        imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762352159/IMG-20251105-WA0054_-_Copy_et6vgt.jpg',
        imageHint: 'professional headshot'
    }
];

export default function OurTeamPage() {
    return (
        <div className="bg-background">
            <div className="container mx-auto px-4 py-16">
                <div className="text-center max-w-2xl mx-auto">
                    <h1 className="text-4xl font-bold font-headline text-foreground">Meet Our Team</h1>
                    <p className="mt-4 text-lg text-muted-foreground">
                        The passionate individuals behind the craft and vision of Reya Jewellery.
                    </p>
                </div>
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 place-items-center">
                    {teamMembers.map((member) => (
                        <div key={member.name} className="text-center space-y-4">
                            <div className="relative aspect-square w-64 h-64 mx-auto rounded-full overflow-hidden">
                                <Image
                                    src={member.imageUrl}
                                    alt={member.name}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={member.imageHint}
                                />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold font-headline text-foreground">{member.name}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
