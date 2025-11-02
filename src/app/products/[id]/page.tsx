import { getProductById, getReviewsByProductId, getProducts } from '@/lib/data';
import { notFound } from 'next/navigation';
import ProductDetailClient from './product-detail-client';

export async function generateStaticParams() {
  const products = getProducts();
  return products.map((product) => ({
    id: product.id,
  }));
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);
  
  if (!product) {
    notFound();
  }
  
  const reviews = getReviewsByProductId(params.id);

  return <ProductDetailClient product={product} reviews={reviews} />;
}
