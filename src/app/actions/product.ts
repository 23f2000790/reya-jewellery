'use server';

import { z } from 'zod';
import { createProduct } from '@/lib/data';
import { revalidatePath } from 'next/cache';

const ProductSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().min(1, 'Description is required'),
  price: z.coerce.number().min(0, 'Price must be a positive number'),
  category: z.enum(['Rings', 'Pendants', 'Bracelets', 'Earrings']),
  imageId: z.string().min(1, 'Image is required'),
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
    imageId: formData.get('imageId'),
  });

  if (!validatedFields.success) {
    return { error: 'Invalid fields. ' + validatedFields.error.flatten().fieldErrors, success: false };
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
