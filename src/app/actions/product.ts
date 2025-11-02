'use server';

import { z } from 'zod';
import { createProduct, addReview as addReviewData, getProductById } from '@/lib/data';
import { revalidatePath } from 'next/cache';
import { getCurrentUser } from './auth';
import { Review } from '@/lib/definitions';

const ProductSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().min(1, 'Description is required'),
  price: z.coerce.number().min(0, 'Price must be a positive number'),
  category: z.enum(['Rings', 'Pendants', 'Bracelets', 'Earrings']),
  imageUrl: z.string().url('Must be a valid image URL'),
});

export async function createProductAction(
  prevState: { error?: string; success?: boolean } | undefined,
  formData: FormData
) {
  const validatedFields = ProductSchema.safeParse({
    name: formData.get('name'),
    description: formData.get('description'),
    price: formData.get('price'),
    category: formData.get('category'),
    imageUrl: formData.get('imageUrl'),
  });

  if (!validatedFields.success) {
    return { error: 'Invalid fields. ' + JSON.stringify(validatedFields.error.flatten().fieldErrors), success: false };
  }

  try {
    createProduct(validatedFields.data);
    revalidatePath('/admin/products');
    revalidatePath('/products');
    return { success: true };
  } catch (e: any) {
    return { error: e.message, success: false };
  }
}

const ReviewSchema = z.object({
  rating: z.coerce.number().min(1, 'Rating is required').max(5),
  reviewText: z.string().min(1, 'Review text is required'),
});

export async function addReview(
  productId: string,
  prevState: { error?: string; success?: boolean, newReview?: Review } | undefined,
  formData: FormData
) {
  const user = await getCurrentUser();
  if (!user) {
    return { error: 'You must be logged in to leave a review.' };
  }

  const validatedFields = ReviewSchema.safeParse({
    rating: formData.get('rating'),
    reviewText: formData.get('reviewText'),
  });

  if (!validatedFields.success) {
    return { error: 'Invalid review data.' };
  }
  
  const { rating, reviewText } = validatedFields.data;

  try {
    const newReview = addReviewData({
      productId,
      author: user.username,
      rating,
      text: reviewText,
    });
    
    revalidatePath(`/products/${productId}`);
    
    return { success: true, newReview };

  } catch (e: any) {
    return { error: 'Failed to submit review.' };
  }
}
