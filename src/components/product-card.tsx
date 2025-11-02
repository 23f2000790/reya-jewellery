import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/lib/definitions';
import { formatCurrency } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const productImage = PlaceHolderImages.find((img) => img.imageUrl === product.imageUrl) || { imageUrl: product.imageUrl, imageHint: product.name };

  return (
    <div className="group relative">
      <Link href={`/products/${product.id}`}>
        <div className="aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
          {productImage ? (
            <Image
              src={productImage.imageUrl}
              alt={product.name}
              width={400}
              height={400}
              className="h-full w-full object-cover object-center transition-opacity group-hover:opacity-80"
              data-ai-hint={productImage.imageHint}
            />
          ) : (
             <div className="h-full w-full bg-muted flex items-center justify-center">
                <span className="text-muted-foreground text-sm">No Image</span>
             </div>
          )}
        </div>
        <div className="mt-2 text-center">
          <h3 className="text-sm font-medium text-foreground">
            {product.name}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {formatCurrency(product.price)}
          </p>
        </div>
      </Link>
    </div>
  );
}
