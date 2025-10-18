"use client";

import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { Heart } from "lucide-react";
import Link from "next/link";
import FavoriteButton from "./FavoriteButton";
import { AddToCart } from "./Products";

export default function FeaturedProductSlider({ products }) {

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
  };

  return (
    <div className="overflow-hidden">
      <Slider {...settings}>
        {products.map((product, index) => (
          <div key={index}>
            <div className="flex flex-col-reverse md:flex-row gap-6 items-center bg-[#f8f8f8] p-6 md:p-12 lg:p-20">
              {/* Text Section */}
              <div className="flex-1 w-full text-center md:text-left space-y-4">
                <h2 className="text-md text-indigo-600 font-semibold">New Product</h2>
                <Link href={`/products/${product._id}`}>
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">{product?.title}</h1>
                </Link>
                <p className="text-gray-600 line-clamp-2">{product?.description}</p>
                <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 pt-4">
                  <Link href={`/checkout?type=buynow&productId=${product._id}`}>
                    <button className="bg-indigo-500 text-white px-5 py-2 rounded-xl text-sm">Buy Now</button>
                  </Link>
                  <div className="flex px-2 py-2">
                    <AddToCart productId={product._id} type="large" />
                  </div>
                  <FavoriteButton productId={product?._id} />
                </div>
              </div>

              {/* Image Section */}
              <div >
                <Link href={`/products/${product._id}`}>
                  <img
                    src={product.image}
                    alt="product"
                    className="h-60 sm:h-72 md:h-80 lg:h-[22rem] object-contain"
                  />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
