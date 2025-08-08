"use client";

// import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import Image from "next/image";
import { Heart } from "lucide-react";
import Link from "next/link";

export default function Category({categories }) {
  
  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 5,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2
        }
      }
    ]
  };


  return (
    <div className="gap-3 overflow-hidden p-5 md:p-10">
      <h1 className="text-2xl font-bold text-center">Shop By Category</h1>
      <Slider {...settings}>
        {categories.map((category, index) => {
          return (
            <Link href={`/categories/${category._id}`}>
              <div className="px-2">
                <div className="flex flex-col gap-2 items-center justify-center">
                  <div className="p-3 ">
                    <img src={category.image} className="md:w-30 md:h-30 h-20 w-20 md:p-3 p-1 rounded-full border-2 border-indigo-100" alt={category.name} />
                    <h1 className="text-center font-bold mt-3">{category.name}</h1>
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </Slider>
    </div>
  );
}
