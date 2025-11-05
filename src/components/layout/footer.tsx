import Link from 'next/link';
import { Instagram, Facebook, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-2 col-span-2 md:col-span-1">
            <h3 className="text-lg font-semibold text-foreground">
              Reya Jewellery
            </h3>
            <p className="text-sm">
              Minimalist jewellery for the modern soul.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-foreground">Shop</h4>
            <ul className="space-y-1">
              <li><Link href="/rings" className="hover:text-foreground">Rings</Link></li>
              <li><Link href="/necklaces" className="hover:text-foreground">Necklaces</Link></li>
              <li><Link href="/bracelets" className="hover:text-foreground">Bracelets</Link></li>
              <li><Link href="/earrings" className="hover:text-foreground">Earrings</Link></li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-foreground">Support</h4>
            <ul className="space-y-1">
              <li><Link href="/customer-support" className="hover:text-foreground">Contact Us</Link></li>
              <li><Link href="/customer-support" className="hovertext-foreground">FAQ</Link></li>
              <li><Link href="/about" className="hover:text-foreground">About Us</Link></li>
              <li><Link href="/our-team" className="hover:text-foreground">Our Team</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-foreground">Terms of Service</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Follow Us</h4>
            <div className="space-y-2">
              <a
                href="https://www.instagram.com/reya.jewellery_?igsh=MXBiOXB6eGswaDluYQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-foreground"
              >
                <Instagram size={20} />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61582058731291"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-foreground"
              >
                <Facebook size={20} />
                <span>Facebook</span>
              </a>
              <a
                href="https://www.linkedin.com/in/reya-jewels-967394389/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-foreground"
              >
                <Linkedin size={20} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-4 text-center text-sm">
          <p>&copy; {currentYear} Reya Jewellery. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
