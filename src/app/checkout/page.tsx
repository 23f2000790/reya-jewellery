'use client';

import { useFormStatus } from 'react-dom';
import { useCart } from '@/hooks/use-cart';
import { useAuth } from '@/hooks/use-auth';
import { createOrder } from '@/lib/data';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button size="lg" className="w-full" disabled={pending}>
      {pending ? 'Placing Order...' : 'Place Order'}
    </Button>
  );
}

export default function CheckoutPage() {
  const { user } = useAuth();
  const { cartItems, totalPrice, clearCart } = useCart();
  const router = useRouter();

  useEffect(() => {
    if (cartItems.length === 0) {
      router.push('/cart');
    }
  }, [cartItems, router]);

  const handlePlaceOrder = (formData: FormData) => {
    const customerName = formData.get('name') as string;
    const customerEmail = formData.get('email') as string;

    const orderItems = cartItems.map(item => ({
      productId: item.id,
      name: item.name,
      quantity: item.quantity,
      price: item.price,
    }));

    const newOrder = createOrder({
      userId: user?.id,
      customerName: user?.username || customerName,
      customerEmail: user?.email || customerEmail,
      items: orderItems,
      total: totalPrice,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    });

    clearCart();
    router.push(`/order-confirmation?orderId=${newOrder.id}`);
  };

  if (cartItems.length === 0) {
    return null; // or a loading skeleton
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold font-headline mb-8 text-center">Checkout</h1>
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Shipping Information</CardTitle>
              <CardDescription>Enter your details to complete the purchase.</CardDescription>
            </CardHeader>
            <CardContent>
              <form action={handlePlaceOrder} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" name="name" defaultValue={user?.username || ''} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" defaultValue={user?.email || ''} required />
                  </div>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" name="address" required />
                  </div>
                <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2 col-span-2">
                        <Label htmlFor="city">City</Label>
                        <Input id="city" name="city" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="pincode">Pincode</Label>
                        <Input id="pincode" name="pincode" required />
                    </div>
                </div>

                <SubmitButton />
              </form>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Order Summary</h2>
          <div className="space-y-4 max-h-96 overflow-y-auto pr-4">
            {cartItems.map(item => {
              const itemImage = PlaceHolderImages.find(img => img.id === item.imageId);
              return (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="relative h-16 w-16 rounded-md overflow-hidden bg-muted">
                      {itemImage && (
                          <Image
                              src={itemImage.imageUrl}
                              alt={item.name}
                              fill
                              className="object-cover"
                          />
                      )}
                      <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                        {item.quantity}
                      </span>
                  </div>
                  <div className="flex-grow">
                    <p className="font-semibold">{item.name}</p>
                  </div>
                  <p className="text-muted-foreground">{formatCurrency(item.price * item.quantity)}</p>
                </div>
              )
            })}
          </div>
          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(totalPrice)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>{formatCurrency(totalPrice)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
