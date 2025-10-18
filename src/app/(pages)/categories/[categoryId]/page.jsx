import FavoriteButton from "@/app/components/FavoriteButton";
import { AddToCart } from "@/app/components/Products";
import { Rating } from "@mui/material";
import Link from "next/link";



export default async function Page({ params }) {
    const { categoryId } = await params;

    if (!categoryId) return null;
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/products?categoryId=${categoryId}`,
        { cache: "no-store" }
    );
    const products = await res.json();

    const catRes = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/categories/${categoryId}`,
        { cache: "no-store" }
    );
    const category = await catRes.json();

    return (
        <div className="flex justify-center p-5 md:px-10 md:py-5">
            <div className="flex flex-col gap-5 max-w-[1080px] p-5">
                <h1 className="text-2xl font-bold text-center ">{category.name}</h1>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
                    {
                        products.map((product, i) => {
                            return <div key={i} className="flex flex-col gap-3 border p-4 rounded-lg items-center justify-self-center justify-center border-gray-300">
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
                                <p className=" text-gray-500 text-sm line-c">{product.shortDescription}</p>

                                <div className="flex gap-3 items-center">
                                    <Rating size="small" name="product-rating" defaultValue={2.5} precision={0.5} readOnly />
                                    <h1 className="text-xs text-gray-400">(0)</h1>
                                </div>
                                <div className="flex items-center gap-6">
                                    <Link href={`/checkout?type=buynow&productId=${product._id}`}>
                                        <button className="bg-indigo-500 text-white px-5 py-2 rounded-xl text-sm">Buy Now</button>
                                    </Link>
                                    <AddToCart productId={product._id} />
                                </div>
                            </div>
                        })
                    }
                </div>
            </div>
        </div>
    );
}

