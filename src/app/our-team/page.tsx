import Image from 'next/image';

const teamMembers = [
    {
        name: 'Rhea Kapoor',
        role: 'Founder & CEO',
        bio: 'Rhea founded Reya with a passion for creating minimalist jewellery that tells a story. Her vision drives the brand\'s aesthetic, focusing on timeless elegance and quality craftsmanship.',
        imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762346945/WhatsApp_Image_2025-11-05_at_16.46.17_3d787afa_ekcrix.jpg',
        imageHint: 'professional headshot'
    },
    {
        name: 'Aarav Singh',
        role: 'Head of Operations',
        bio: 'Aarav ensures that every piece of Reya jewellery reaches you perfectly. He oversees everything from production to customer experience, making sure our operations run smoothly.',
        imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762352160/WhatsApp_Image_2025-11-05_at_18.00.48_c1ea013f_-_Copy_whyzdk.jpg',
        imageHint: 'professional headshot'
    },
    {
        name: 'Priya Sharma',
        role: 'Marketing Lead',
        bio: 'Priya shares the Reya story with the world. With a creative eye and a strategic mind, she connects our brand with those who appreciate quiet luxury and timeless design.',
        imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762352159/IMG-20251105-WA0049_-_Copy_ubhuqc.jpg',
        imageHint: 'professional headshot'
    },
    {
        name: 'Kavya Reddy',
        role: 'Lead Designer',
        bio: 'Kavya is the creative force behind our designs, blending modern aesthetics with timeless appeal to craft pieces that are both unique and wearable.',
        imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762352159/IMG-20251105-WA0054_-_Copy_et6vgt.jpg',
        imageHint: 'professional headshot'
    },
    {
        name: 'Vikram Chauhan',
        role: 'Customer Relations Manager',
        bio: 'Vikram is dedicated to ensuring every customer has a wonderful experience. He leads our support team with a focus on helpfulness and care.',
        imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762352159/IMG-20251105-WA0055_hrydev.jpg',
        imageHint: 'professional headshot'
    },
    {
        name: 'Anjali Mehta',
        role: 'Social Media Manager',
        bio: 'Anjali brings the world of Reya to life on social media, creating a vibrant community and sharing the stories behind our collections.',
        imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762352159/IMG-20251105-WA0053_-_Copy_f1k5rl.jpg',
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
