import { AddToCart } from '@/app/components/Products';
import { Heart } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import toast from 'react-hot-toast';


export default function Details({ product, category, brand }) {
     if (!category || !brand) {
    // You can return a loading state, fallback UI, or null
    return <div>Loading category or brand info...</div>;
  }
  console.log(category)

    return (
        <div className='w-full flex flex-col gap-3'>
            <div className='flex gap-4' >
                <Link href={`/categories/${category._id}`}>
                    <div className='flex items-center gap-3 bg-indigo-50 border  border-indigo-400 px-3 py-1 rounded-full'>
                        <img className='h-5 w-5' src={category.image} alt="category-image" />
                        <h1 className='text-sm font-bold'>{category.name}</h1>
                    </div>
                </Link>

                <div className='flex items-center gap-3 bg-indigo-50 border  border-indigo-400 px-3 py-1 rounded-full'>
                    <img className='h-5 ' src={brand.image} alt="brand-image" />
                    <h1 className='text-sm font-bold'>{brand.name}</h1>
                </div>
            </div>
            <h1 className='font-semibold text-xl md:text-4xl'>{product?.title}</h1>
            <h1 className='text-gray-600 text-sm line-clamp-3 md:line-clamp-4'>{product?.shortDescription}</h1>
            <h1 className='text-green-500 text-lg font-bold'>${product?.salePrice}{" "} <span className='line-through text-gray-700 text-sm'>${product?.price}</span> </h1>
            <div className='flex flex-wrap items-center gap-5 '>
                <Link href={`/checkout?type=buynow&productId=${product._id}`}>
                    <button className="bg-indigo-500 text-white px-5 py-2 rounded-xl text-sm">Buy Now</button>
                  </Link>
                <Link href={"/"}>
                    <AddToCart productId={product._id}/>
                </Link>
                <Link href={"/"}>
                    <Heart size={20} className='text-pink-600' />
                </Link>
            </div>
            <div className="flex flex-col gap-2 py-6">

                <p className='text-gray-500'>{product.description}</p>
            </div>

        </div>
    );
}


