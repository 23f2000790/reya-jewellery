'use server';

import { z } from 'zod';
import { createProduct } from '@/lib/data';
import { revalidatePath } from 'next/cache';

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
