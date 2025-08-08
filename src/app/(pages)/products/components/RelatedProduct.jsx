// import { Rating } from '@mui/material';
import { AddToCart } from '@/app/components/Products';
import { Heart, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

export default async function RelatedProduct({ categoryId }) {
  if (!categoryId) return null;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/products?categoryId=${categoryId}`,
    { cache: "no-store" }
  );
  const products = await res.json();


  return (
    <div className='w-full flex justify-center '>
      <div className="flex flex-col gap-5 max-w-[1080px] p-5">
        <h1 className="text-2xl font-bold text-center">Related Products</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {products.map((product) => (
            <div key={product._id} className="flex flex-col gap-3 border p-4 rounded-lg border-gray-300">
              <div className="relative w-full">
                <img
                  src={product.image}
                  alt={product.title}
                  className="rounded-lg h-50 w-full object-contain"
                />
                <div className="absolute top-1 right-1">
                  <button className="px-5 py-2 rounded-lg text-danger text-xs hover:bg-pink-200 hover:rounded-full">
                    <Heart size={20} />
                  </button>
                </div>
              </div>

              <Link href={`/products/${product._id}`}>
                <h1 className="text-black font-semibold line-clamp-2">{product.title}</h1>
              </Link>

              <div>
                <h2 className="text-green-500 text-sm font-bold">
                  ${product.salePrice}{" "}
                  <span className="line-through text-xs text-gray-600">${product.price}</span>
                </h2>
              </div>

              <p className="text-gray-500 text-sm line-clamp-2">{product.shortDescription}</p>

              <div className="flex gap-3 items-center">
                {/* <Rating
                  size="small"
                  name="product-rating"
                  defaultValue={product.rating || 2.5}
                  precision={0.5}
                  readOnly
                /> */}
                <h1 className="text-xs text-gray-400">({product.reviewCount || 0})</h1>
              </div>

              <div className="flex items-center gap-6">
                <button className="flex bg-indigo-600 text-white px-5 py-2 rounded-lg text-xs">Buy Now</button>
                <AddToCart productId={product._id}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
