// import FavoriteButton from "@/app/components/FavoriteButton";
// import { AddToCart } from "@/app/components/Products";
// import { Rating } from "@mui/material";
// import { Heart, ShoppingCart } from "lucide-react";
// import Link from "next/link";

// export default async function Page({ params }) {
//   const { collectionsId } = await params;

//   if (!collectionsId) return null;

//   // Fetch the collection data
//   const catRes = await fetch(
//     `${process.env.NEXT_PUBLIC_BASE_URL}/api/collections/${collectionsId}`,
//     { cache: "no-store" }
//   );
//   const collection = await catRes.json();

//   // Get the products array (IDs)
//   const productIds = collection?.products || [];

//   // Fetch all product details using Promise.all
//   const products = await Promise.all(
//     productIds.map(async (id) => {
//       const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/products/${id}`);
//       return res.json();
//     })
//   );

//   console.log("fetch product", products)


//   return (
//     <div className="flex justify-center p-5 md:px-10 md:py-5">
//       <div className="flex flex-col gap-5 max-w-[1080px] w-full p-5">
//         <div className="w-full flex  justify-center">
//             <img className="h-[140px]" src={collection.image} alt="" />
//         </div>
//         <h1 className="text-2xl font-bold text-center">{collection.title}</h1>
//         <p className="text-center text-gray-500">{collection.subTitle}</p>

//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
//           {products.map((product) => (
//             <div key={product._id} className="flex flex-col gap-3 border p-4 rounded-lg items-center justify-center border-gray-300">
//               <div className="relative w-full">
//                 <img src={product.image} alt={product.title} className="rounded-lg h-50 w-full object-contain" />
//                 <div className="absolute top-1 right-1">
//                     <FavoriteButton productId={product?._id} /> 
//                 </div>
//               </div>
//               <Link href={`/products/${product._id}`}>
//                 <h1 className="text-black font-semibold line-clamp-2">{product.title}</h1>
//               </Link>
//               <div>
//                 <h2 className="text-green-500 text-sm font-bold">${product.salePrice}{" "}
//                   <span className="line-through text-xs text-gray-600">${product.price}</span>
//                 </h2>
//               </div>
//               <p className="text-gray-500 text-sm line-clamp-2">{product.shortDescription}</p>

//               <div className="flex gap-3 items-center">
//                 <Rating size="small" name="product-rating" defaultValue={2.5} precision={0.5} readOnly />
//                 <h1 className="text-xs text-gray-400">(0)</h1>
//               </div>
//               <div className="flex items-center gap-6">
//                 <button className="flex bg-indigo-600 text-white px-5 py-2 rounded-lg text-xs">Buy Now</button>
//                 <AddToCart productId={product._id}/>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }



import FavoriteButton from "@/app/components/FavoriteButton";
import { AddToCart } from "@/app/components/Products";
import { Rating } from "@mui/material";
import Link from "next/link";

export default async function Page({ params }) {
  const { collectionsId } = params;

  if (!collectionsId) return null;

  // Fetch collection data
  const catRes = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/collections/${collectionsId}`,
    { cache: "no-store" }
  );

  if (!catRes.ok) {
    return <p>Collection not found</p>;
  }

  const collection = await catRes.json();

  // Fetch products by IDs
  const products = (
    await Promise.all(
      (collection.products || []).map(async (id) => {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/products/${id}`);
        if (!res.ok) return null;
        return res.json();
      })
    )
  ).filter(Boolean);

  return (
    <div className="flex justify-center p-5 md:px-10 md:py-5">
      <div className="flex flex-col gap-5 max-w-[1080px] w-full p-5">
        {/* Collection header */}
        <div className="w-full flex justify-center mb-4">
          <img className="h-[140px]" src={collection.image} alt={collection.title} />
        </div>
        <h1 className="text-2xl font-bold text-center">{collection.title}</h1>
        <p className="text-center text-gray-500">{collection.subTitle}</p>

        {/* Products grid */}
        {products.length === 0 ? (
          <p className="text-center mt-5">No products found in this collection.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
            {products.map((product) => (
              <div
                key={product._id}
                className="flex flex-col gap-3 border p-4 rounded-lg items-center justify-center border-gray-300"
              >
                <div className="relative w-full">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="rounded-lg h-50 w-full object-contain"
                  />
                  <div className="absolute top-1 right-1">
                    <FavoriteButton productId={product._id} />
                  </div>
                </div>
                <Link href={`/products/${product._id}`}>
                  <h1 className="text-black font-semibold line-clamp-2 cursor-pointer hover:underline">
                    {product.title}
                  </h1>
                </Link>
                <div>
                  <h2 className="text-green-500 text-sm font-bold">
                    ${product.salePrice}{" "}
                    <span className="line-through text-xs text-gray-600">${product.price}</span>
                  </h2>
                </div>
                <p className="text-gray-500 text-sm line-clamp-2">{product.shortDescription}</p>

                <div className="flex gap-3 items-center">
                  <Rating
                    size="small"
                    name="product-rating"
                    defaultValue={2.5}
                    precision={0.5}
                    readOnly
                  />
                  <h1 className="text-xs text-gray-400">(0)</h1>
                </div>
                <div className="flex items-center gap-6">
                  <button className="flex bg-indigo-600 text-white px-5 py-2 rounded-lg text-xs">
                    Buy Now
                  </button>
                  <AddToCart productId={product._id} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
