'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';
import { Suspense } from 'react';

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)] bg-background px-4">
      <div className="text-center p-8 border rounded-lg shadow-sm max-w-lg w-full">
        <CheckCircle2 className="mx-auto h-16 w-16 text-green-500" />
        <h1 className="mt-6 text-3xl font-bold font-headline">Thank you for your order!</h1>
        <p className="mt-2 text-muted-foreground">
          Your order has been placed successfully.
        </p>
        {orderId && (
            <p className="mt-4 text-lg">
                Your Order ID is: <span className="font-semibold text-primary">{orderId}</span>
            </p>
        )}
        <p className="mt-2 text-sm text-muted-foreground">
            You will receive an email confirmation shortly.
        </p>
        <Button asChild className="mt-8">
          <Link href="/products">Continue Shopping</Link>
        </Button>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ConfirmationContent />
        </Suspense>
    )
}
