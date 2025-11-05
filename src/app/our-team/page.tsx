import Image from 'next/image';
import Link from 'next/link';

const teamMembers = [
    {
        name: 'Kratika Bansal',
        imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762352160/WhatsApp_Image_2025-11-05_at_18.00.48_c1ea013f_-_Copy_whyzdk.jpg',
        imageHint: 'professional headshot',
        linkedinUrl: 'https://www.linkedin.com/in/kratika-bansal-10715121a/'
    },
    {
        name: 'Anushka Sainani',
        imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762352159/IMG-20251105-WA0053_-_Copy_f1k5rl.jpg',
        imageHint: 'professional headshot',
        linkedinUrl: 'https://www.linkedin.com/in/anushka-sainani-04b9552bb/'
    },
    {
        name: 'Lucky Sawal',
        imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762353246/IMG-20251105-WA0055_f88xld.jpg',
        imageHint: 'professional headshot',
        linkedinUrl: 'https://www.linkedin.com/in/lucky-sawal-9b0b1628b/'
    },
    {
        name: 'Vishesh Agarwal',
        imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762353314/WhatsApp_Image_2025-11-05_at_20.03.13_f495a838_sxnwqc.jpg',
        imageHint: 'professional headshot',
        linkedinUrl: 'https://www.linkedin.com/in/vishesh-agarwal-a84860293/'
    },
    {
        name: 'Ishan Khandelwal',
        imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762352159/IMG-20251105-WA0049_-_Copy_ubhuqc.jpg',
        imageHint: 'professional headshot',
        linkedinUrl: 'http://linkedin.com/in/ishan-khandelwal-304361268/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3Bi8hwtswRSN28ysZAW%2FOIMA%3D%3D'
    },
    {
        name: 'Sarvagya Gupta',
        imageUrl: 'https://res.cloudinary.com/dwuuyi0ta/image/upload/v1762352159/IMG-20251105-WA0054_-_Copy_et6vgt.jpg',
        imageHint: 'professional headshot',
        linkedinUrl: 'https://www.linkedin.com/in/wwwsarvagya-gupta-52a3a2241/?skipRedirect=true'
    }
];

export default function OurTeamPage() {
    return (
        <div className="bg-background">
            <div className="container mx-auto px-4 py-16">
                <div className="text-center max-w-2xl mx-auto">
                    <h1 className="text-4xl font-bold font-headline text-foreground">Meet Our Team</h1>
                    <p className="mt-4 text-lg text-primary">
                        The passionate individuals behind the craft and vision of Reya Jewellery.
                    </p>
                </div>
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 place-items-center">
                    {teamMembers.map((member) => (
                        <div key={member.name} className="text-center space-y-4">
                             <a href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" className="block relative aspect-square w-64 h-64 mx-auto rounded-full overflow-hidden group">
                                <Image
                                    src={member.imageUrl}
                                    alt={member.name}
                                    fill
                                    className="object-cover group-hover:opacity-80 transition-opacity"
                                    data-ai-hint={member.imageHint}
                                />
                             </a>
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
