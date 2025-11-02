'use client';

import { useActionState, useEffect, useState } from 'react';
import type { Product, Review } from '@/lib/definitions';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/hooks/use-toast';
import { Star, ShoppingCart, MessageSquarePlus } from 'lucide-react';
import ProductGallery from '@/components/product-gallery';
import { useAuth } from '@/hooks/use-auth';
import { Textarea } from '@/components/ui/textarea';
import { useFormStatus } from 'react-dom';
import { addReview } from '@/app/actions/product';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';

type ProductDetailClientProps = {
  product: Product;
  reviews: Review[];
};

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? 'Submitting Review...' : 'Submit Review'}
        </Button>
    );
}

export default function ProductDetailClient({ product, reviews: initialReviews }: ProductDetailClientProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const { user } = useAuth();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviews, setReviews] = useState(initialReviews);
  const [isReviewDialogOpen, setReviewDialogOpen] = useState(false);

  const addReviewWithProductId = addReview.bind(null, product.id);
  const [state, formAction] = useActionState(addReviewWithProductId, undefined);

  useEffect(() => {
    if (state?.success && state.newReview) {
      toast({
        title: 'Review Submitted',
        description: 'Thank you for your feedback!',
      });
      setReviews(prev => [state.newReview!, ...prev]);
      setRating(0);
      setReviewDialogOpen(false);
    } else if (state?.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
  }, [state, toast]);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
    });
    toast({
      title: 'Added to cart',
      description: `${product.name} has been added to your cart.`,
    });
  };

  const averageRating = reviews.length > 0
    ? reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length
    : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <ProductGallery images={product.images} />
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-headline">{product.name}</h1>
            <p className="text-2xl mt-2 text-muted-foreground">{formatCurrency(product.price)}</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.floor(averageRating) ? 'text-primary fill-primary' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-muted-foreground text-sm">({reviews.length} reviews)</span>
          </div>

          <p className="text-foreground/80 leading-relaxed">{product.description}</p>
          
          <div className="flex flex-wrap gap-4 items-center">
            <Button size="lg" className="w-full sm:w-auto" onClick={handleAddToCart}>
                <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
            </Button>
            <Dialog open={isReviewDialogOpen} onOpenChange={setReviewDialogOpen}>
                <DialogTrigger asChild>
                    <Button size="lg" variant="outline" className="w-full sm:w-auto">
                        <MessageSquarePlus className="mr-2 h-5 w-5" /> Write a Review
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Write a Review</DialogTitle>
                        <DialogDescription>Share your thoughts on the {product.name}.</DialogDescription>
                    </DialogHeader>
                    <form id={`review-form-${product.id}`} action={formAction} className="space-y-4 pt-4">
                        <div className="space-y-2">
                          <Label htmlFor="author">Name</Label>
                          <Input id="author" name="author" defaultValue={user?.username ?? ''} placeholder="Your name" required />
                        </div>
                        <div className="space-y-2">
                            <Label>Rating</Label>
                            <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, index) => {
                                    const starValue = index + 1;
                                    return (
                                        <button
                                            key={starValue}
                                            type="button"
                                            onMouseEnter={() => setHoverRating(starValue)}
                                            onMouseLeave={() => setHoverRating(0)}
                                            onClick={() => setRating(starValue)}
                                            className="focus:outline-none"
                                        >
                                            <Star
                                                className={`h-6 w-6 cursor-pointer transition-colors ${
                                                    starValue <= (hoverRating || rating)
                                                        ? 'text-primary fill-primary'
                                                        : 'text-gray-300'
                                                }`}
                                            />
                                        </button>
                                    );
                                })}
                            </div>
                            <input type="hidden" name="rating" value={rating} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="reviewText">Review</Label>
                            <Textarea id="reviewText" name="reviewText" placeholder="Share your thoughts about the product..." required />
                        </div>
                         <DialogFooter>
                            <SubmitButton />
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
          </div>
          
          <div className="border-t pt-6 space-y-8">
            <div>
                <h2 className="text-2xl font-bold font-headline mb-4">Customer Reviews</h2>
                <div className="space-y-6">
                {reviews.length > 0 ? (
                    reviews.map((review) => (
                    <div key={review.id} className="border-b pb-4">
                        <div className="flex items-center mb-1">
                        <p className="font-semibold">{review.author}</p>
                        <div className="flex items-center ml-4">
                            {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className={`h-4 w-4 ${
                                i < review.rating ? 'text-primary fill-primary' : 'text-gray-300'
                                }`}
                            />
                            ))}
                        </div>
                        </div>
                        <p className="text-muted-foreground">{review.text}</p>
                    </div>
                    ))
                ) : (
                    <p className="text-muted-foreground">No reviews yet. Be the first to write one!</p>
                )}
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
