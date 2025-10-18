"use client"
import { Rating } from "@mui/material";
import { Heart, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import FavoriteButton from "./FavoriteButton";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { MdAddShoppingCart } from "react-icons/md";

export default function ProductsView({ products }) {


    return (
        <section className="w-full flex justify-center">
            <div className="flex flex-col gap-5 max-w-[1080px] p-5">
                <h1 className="text-2xl font-bold text-center ">Products</h1>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
                    {
                        products.map((product) => {
                            return <div key={product.title} className="flex flex-col gap-3 border p-4 rounded-lg border-gray-300">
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
        </section>
    );
}

export function AddToCart({ productId, type = "small" }) {
    const { data: session } = useSession();
    const [isInCart, setIsInCart] = useState(false);

    useEffect(() => {
        const fetchCartItems = async () => {
            if (!session?.user?.email) return;

            try {
                const res = await fetch("/api/cart");
                const data = await res.json();
                const cartProductIds = data?.cartItems?.map((item) => item.productId) || [];

                setIsInCart(cartProductIds.includes(productId));
            } catch (error) {
                console.error("Failed to fetch cart:", error);
            }
        };

        fetchCartItems();
    }, [session, productId]);

    const handleToggleCart = async () => {
        if (!session?.user?.email) {
            return alert("Please login first.");
        }

        try {
            const url = "/api/cart";
            const method = isInCart ? "DELETE" : "POST";

            const res = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ productId }),
            });

            const data = await res.json();
            if (res.ok) {
                if (isInCart) {
                    toast.success("Removed from cart");
                    setIsInCart(false);
                } else {
                    toast.success("Added to cart");
                    setIsInCart(true);
                }
            } else {
                toast.error(data.error || "Action failed");
            }
        } catch (error) {
            console.error("Cart toggle error:", error);
        }
    };

    return (
        <button
            onClick={handleToggleCart}
            className={`flex items-center gap-2 px-5 py-2 rounded-lg 
                ${isInCart ? "bg-red-100 text-red-600" : "bg-gray-200 text-black"} 
                text-xs`}
        >
            {
                isInCart
                    ? <>
                        <ShoppingCart size={20} />
                        {type === "large" && <span>Click to Remove</span>}
                    </>
                    : <>
                        <MdAddShoppingCart fontSize="small" />
                        {type === "large" && <span>Add to Cart</span>}
                    </>
            }
        </button>
    );
}

