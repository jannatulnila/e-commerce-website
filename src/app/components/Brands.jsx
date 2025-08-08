"use client";

// import React, { useEffect, useState } from "react";
import Slider from "react-slick";

export default function Brands({brands}) {
  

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
    <div className="flex flex-col gap-8 justify-center overflow-hidden p-5 md:p-10">
      <Slider {...settings}>
        {brands.map((brand, index) => {
          return (
              <div className="px-2">
                <div className="flex flex-col gap-2 items-center justify-center">
                  <div className="p-3 h-22 md:p-3 rounded-lg border-2 border-indigo-100 ">
                    <img src={brand.image} className="h-full w-full  object-cover" alt={brand.name} />
                  </div>
                </div>
              </div>
          )
        })}
      </Slider>
    </div>
  );
}
