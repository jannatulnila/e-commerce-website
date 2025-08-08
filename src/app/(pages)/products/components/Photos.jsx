"use client"
import React, { useState } from 'react';

export default function Photos({images}) {
    const  [selectedImage, setSelectedImage] = useState(images[1])
       if (!images || images.length === 0) return <p>No images available.</p>;
    return (
        <div className=' flex flex-col gap-3 w-full '>
           <div className='flex justify-center w-full'>
             <img
                src={selectedImage}
                className=" object-cover h-[350px] md:h-[430px]"
            />
           </div>
           <div className='flex flex-wrap justify-center items-center gap-3'>
              {
                images.map((item, i)=>{
                    return <div key={i}  onClick={()=>{
                        setSelectedImage(item)
                    }}
                    className='w-[80px] rounded p-2 border border-gray-300'
                    >
                        <img 
                        className=" object-cover  "
                        src={item} alt="" />
                    </div>
                })
              }
           </div>
        </div>
    );
}

