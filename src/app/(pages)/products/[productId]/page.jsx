import React from "react";
import toast from "react-hot-toast";
import Photos from "../components/Photos";
import Details from "../components/Details";
import Reviews from "../components/Reviews";
import RelatedProduct from "../components/RelatedProduct";

export default async function Page({ params }) {
    const { productId } = await params;

    // Fetch product data from your API route
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/products/${productId}`, {
        cache: "no-store",
    });

    if (!res.ok) {
        return <div>Failed to load product</div>
    }

    const product = await res.json();


    const categoryRes = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/categories/${product.categoryId}`, {
        cache: "no-store",
    });
    const category = categoryRes.ok ? await categoryRes.json() : null;

    const brendsRes = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/brands/${product.brandId}`, {
        cache: "no-store",
    });
    const brand = brendsRes.ok ? await brendsRes.json() : null;


    return (
        <div className="p-5 md:p-10">
            {/* photo, details */}
            <section className="flex flex-col-reverse md:flex-row gap-3">
                <Photos images={[product?.image, ...(product?.images ?? [])]} />
                <Details product={product} category={category} brand={brand} />


            </section>
            <section>
                {/*  review */}
                <Reviews productId={productId} />
                {/* RelatedProduct */}
                <RelatedProduct categoryId={product.categoryId}  />
            </section>

        </div>
    );
}
