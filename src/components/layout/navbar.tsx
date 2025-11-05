'use client';

import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import CartIcon from '@/components/cart-icon';
import { useAuth } from '@/hooks/use-auth';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { logout } from '@/app/actions/auth';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Rings', href: '/rings' },
  { name: 'Necklaces', href: '/necklaces' },
  { name: 'Bracelets', href: '/bracelets' },
  { name: 'Earrings', href: '/earrings' },
  { name: 'Our Team', href: '/our-team' },
  { name: 'Customer Support', href: '/customer-support' },
];

export default function Navbar() {
  const { user, loading, refreshUser } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    await refreshUser();
    router.push('/');
  };

  const UserButton = () => {
    if (loading) {
      return <div className="w-8 h-8 rounded-full bg-muted animate-pulse" />;
    }

    if (user) {
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarFallback>
                  {user.username.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">
                  {user.username}
                </p>
                <p className="text-xs leading-none text-muted-foreground">
                  {user.email}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {user.role === 'admin' && (
              <DropdownMenuItem onClick={() => router.push('/admin')}>
                Admin Panel
              </DropdownMenuItem>
            )}
            <DropdownMenuItem onClick={() => router.push('/profile')}>
              My Account
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }

    return (
      <Button asChild>
        <Link href="/login">Login</Link>
      </Button>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center"
          >
            <Image 
              src="https://res.cloudinary.com/dsqdyzxaa/image/upload/v1762351901/a-digital-art-image-of-the-name-reya-dis_k_QZuX0jQpOnnhsNe28KUw_FrT_Jks1SI-rwp6Np3vAeg__1_-removebg-preview_wqhrkk.png" 
              alt="Reya Jewellery Logo"
              width={120}
              height={40}
              className="object-contain"
            />
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="transition-colors hover:text-foreground/80 text-foreground/60"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <CartIcon />
            <UserButton />
          </div>

          <div className="md:hidden flex items-center">
            <CartIcon />
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col h-full">
                  <div className="p-4 border-b">
                     <div className="flex items-center gap-4">
                        {user ? (
                           <>
                           <Avatar>
                              <AvatarFallback>{user.username.charAt(0).toUpperCase()}</AvatarFallback>
                           </Avatar>
                           <div>
                              <p className="font-semibold">{user.username}</p>
                              <button onClick={handleLogout} className="text-sm text-muted-foreground">Log out</button>
                           </div>
                           </>
                        ) : (
                           <Button asChild className="w-full">
                              <Link href="/login">Login</Link>
                           </Button>
                        )}
                     </div>
                  </div>
                  <nav className="flex flex-col gap-4 p-4">
                    {navLinks.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        className="text-lg font-medium"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
