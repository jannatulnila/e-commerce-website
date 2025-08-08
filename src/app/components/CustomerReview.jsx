"use client"
import { Rating } from '@mui/material';
import React from 'react';
const reviews = [
    {
        "name": "Siara Ahmed",
        "message": "Absolutely love it! High quality and fast delivery.",
        "rating": 4,
        "imageUrl": "https://i.ibb.co/99Lmx8fb/images-13.jpg"
    },
    {
        "name": "Zahid Hasan",
        "message": "Excellent service and product quality. Highly recommend!",
        "rating": 5,
        "imageUrl": "https://i.ibb.co/cc87XVHL/download-18.jpg"
    },
    {
        "name": "Samaira Nawri",
        "message": "Item exactly as described, and customer support was very helpful.",
        "rating": 5,
        "imageUrl": "https://i.ibb.co/g0xvfWN/360-F-584652599-s89ly-Uh-PSMf-X5-Ys-Rl-Ksa1-Agl-JT7v-Nio-O.jpg"
    }
]

export default function CustomerReview() {
    return (
        <section className='flex justify-center'>

            <div className='w-full p-5 md:max-w-[1050px] flex flex-col gap-3'>
                <h1 className="text-2xl font-bold text-center ">Our Customer Love</h1>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                    {
                        reviews.map((review, index) => {
                            return <div key={index} className='flex flex-col gap-2 p-4 rounded-lg justify-center items-center border border-gray-200'>
                                <img src={review.imageUrl} alt="customer-name" className='h-35 w-35 rounded-full object-cover' />
                                <h1 className='font-bold text-lg'>{review.name}</h1>
                                <Rating
                                    size="small"
                                    name="customer-rating" defaultValue={2.5} precision={0.5}
                                    readOnly />
                                <p className='text-sm text-gray-500 text-center'>{review.message}</p>
                            </div>
                        })
                    }
                </div>
            </div>

        </section>
    );
}

