'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { createProductAction } from '@/app/actions/product';
import Link from 'next/link';
import { getCategories, getProducts } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Creating Product...' : 'Create Product'}
    </Button>
  );
}

export default function NewProductPage() {
  const [state, formAction] = useActionState(createProductAction, undefined);
  const router = useRouter();
  const { toast } = useToast();
  const categories = getCategories();

  useEffect(() => {
    if (state?.success) {
      toast({
        title: 'Product Created',
        description: 'The new product has been added successfully.',
      });
      router.push('/admin/products');
    } else if (state?.error) {
      toast({
        variant: 'destructive',
        title: 'Error creating product',
        description: state.error,
      });
    }
  }, [state, router, toast]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Product</CardTitle>
        <CardDescription>Fill out the details for the new product.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Product Name</Label>
            <Input id="name" name="name" placeholder="e.g. Aura Gold Ring" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" placeholder="Describe the product" required />
          </div>
           <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
                <Label htmlFor="price">Price (INR)</Label>
                <Input id="price" name="price" type="number" placeholder="e.g. 2499" required />
            </div>
            <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select name="category" required>
                    <SelectTrigger id="category">
                        <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                        {categories.map(category => (
                            <SelectItem key={category.id} value={category.name}>{category.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
           </div>
            <div className="space-y-2">
                <Label htmlFor="imageId">Image</Label>
                 <Select name="imageId" required>
                    <SelectTrigger id="imageId">
                        <SelectValue placeholder="Select an image" />
                    </SelectTrigger>
                    <SelectContent>
                        {PlaceHolderImages.map(image => (
                            <SelectItem key={image.id} value={image.id}>{image.description}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
          <div className="flex justify-end gap-2">
            <Button asChild variant="outline">
                <Link href="/admin/products">Cancel</Link>
            </Button>
            <SubmitButton />
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
