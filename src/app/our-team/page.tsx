import Image from 'next/image';

const teamMembers = [
    {
        name: 'Rhea Kapoor',
        role: 'Founder & CEO',
        bio: 'Rhea founded Reya with a passion for creating minimalist jewellery that tells a story. Her vision drives the brand\'s aesthetic, focusing on timeless elegance and quality craftsmanship.',
        imageUrl: 'https://picsum.photos/seed/101/400/400',
        imageHint: 'professional headshot'
    },
    {
        name: 'Aarav Singh',
        role: 'Head of Operations',
        bio: 'Aarav ensures that every piece of Reya jewellery reaches you perfectly. He oversees everything from production to customer experience, making sure our operations run smoothly.',
        imageUrl: 'https://picsum.photos/seed/102/400/400',
        imageHint: 'professional headshot'
    },
    {
        name: 'Priya Sharma',
        role: 'Marketing Lead',
        bio: 'Priya shares the Reya story with the world. With a creative eye and a strategic mind, she connects our brand with those who appreciate quiet luxury and timeless design.',
        imageUrl: 'https://picsum.photos/seed/103/400/400',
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
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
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
                                <p className="text-primary font-medium">{member.role}</p>
                                <p className="mt-2 text-muted-foreground max-w-xs mx-auto">{member.bio}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
