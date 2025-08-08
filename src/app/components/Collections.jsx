"use client";

import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import Image from "next/image";
import { Heart } from "lucide-react";
import Link from "next/link";

export default function Collections({collection}) {

  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 2,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  return (
    <div className=" overflow-hidden p-5 md:p-10 ">
      <Slider {...settings}>
        {collection.map((coll, index) => (
          <div key={index} className="px-2">
            <div className="flex rounded-xl gap-4 bg-gradient-to-tr to-[#d9e2f1] from-[#cce7f5] p-5 w-full h-full ">
              <div className="flex flex-col  gap-4">

                {/* Text Section */}
                <div className="flex flex-col gap-4">
                  <h1 className="md:text-3xl text-xl font-bold">{coll?.title}</h1>
                  <p className="text-gray-600 md:text-sm text-xs line-clamp-2">{coll?.subTitle}</p>
                </div>
                <div className="flex gap-4">
                  <Link href={`/collections/${coll._id}`}>
                     <button className="bg-indigo-500 text-white px-5 py-2 rounded-xl text-sm">SHOP NOW</button>
                  </Link>

                </div>
              </div>

              {/* Image Section */}
              <div className="flex-1 w-full flex justify-center">
                <img
                  src={coll.image}
                  alt="product"
                  className="h-30 sm:h-30  md:h-40  object-cover"
                />
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
