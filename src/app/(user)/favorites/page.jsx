"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import FavoriteButton from "@/app/components/FavoriteButton";
import { Rating } from "@mui/material";
import { ShoppingCart } from "lucide-react";
import { AddToCart } from "@/app/components/Products";

export default function Page() {
  const [favorites, setFavorites] = useState([]);
  console.log(favorites)

  useEffect(() => {
    const fetchFavorites = async () => {
      // const res = await fetch("/api/favorites");
      const res = await fetch("/api/favorites", {
        credentials: "include",
        cache: "no-store"
      });
      if (res.ok) {
        const data = await res.json();
        setFavorites(data);
      }
    };
    fetchFavorites();
  }, []);

  return (
    <section className="p-6">
      {favorites.length === 0 ? (
        <div className=" flex flex-col gap-5 items-center justify-center w-full h-full py-20">
          <img src="/svgs/Empty-pana (1).svg" alt="No favorites" className="h-[200px]" />
          <h1 className=" text-xl">Empty! You have no favorite products.</h1>
          <p className="text-gray-500 text-lg">Please add products to Favorites</p>
        </div>
      ) : (
        <div>
          <h1 className="text-2xl font-bold text-center mb-4">Your Favorite Products</h1>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

            {favorites.map((product) => (
              <div key={product.title} className="flex flex-col gap-3 border p-4 rounded-lg border-gray-300">
                <div className="relative w-full">
                  <img src={product.image} alt="" className="rounded-lg h-50 w-full object-contain" />
                  <div className="absolute top-1 right-1">
                    <FavoriteButton productId={product?._id} />
                  </div>
                </div>
                <Link href={`/products/${product?._id}`}>
                  <h1 className=" text-black font-semibold line-clamp-2">{product.title}</h1>
                </Link>
                <div className="">
                  <h2 className="text-green-500 text-sm text-bold">${product.salePrice}{" "}
                    <span className="line-through text-xs text-gray-600">${product.price}</span></h2>
                </div>
                <p className=" text-gray-500 text-sm line-clamp-1">{product.shortDescription}</p>

                <div className="flex gap-3 items-center">
                  <Rating
                    size="small"
                    name="product-rating" defaultValue={2.5} precision={0.5}
                    readOnly />
                  <h1 className="text-xs text-gray-400">(0)</h1>
                </div>
                <div className="flex items-center gap-4">
                  <Link href={`/checkout?type=buynow&productId=${product._id}`}>
                    <button className="bg-indigo-500 text-white px-2 py-2 rounded-xl text-sm">Buy Now</button>
                  </Link>
                  <button className="flex px-2 py-2 rounded-lg text-xs">
                    <AddToCart productId={product._id} type="large" />

                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      )}
    </section>
  );
}
