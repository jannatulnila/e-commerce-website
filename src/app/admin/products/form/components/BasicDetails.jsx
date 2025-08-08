"use client";
import React, { useEffect, useState } from 'react';

export default function BasicDetails({ data, handleData }) {
    const [brands, setBrands] = useState([]);
    const [categories, setCategories] = useState([]);


    useEffect(() => {
        fetch("/api/brands")
            .then(res => res.json())
            .then(data => setBrands(data))
            .catch(err => console.error("Error fetching brands:", err));
    }, []);

    useEffect(() => {
        fetch("/api/categories")
            .then(res => res.json())
            .then(data => setCategories(data))
            .catch(err => console.error("Error fetching brands:", err));
    }, []);

    return (
        <section className='flex-1 flex flex-col gap-3 bg-white rounded-xl p-4 border-gray-100'>
            <h1 className='font-semibold'>Basic Details</h1>

            <div className='flex flex-col gap-1 '>
                <label className='text-gray-500 text-xs' htmlFor="product-title">Product Name <span className='text-red-500 '>*</span></label>
                <input
                    type="text"
                    placeholder='Enter Title'
                    name='product-title'
                    id='product-title'
                    value={data?.title ?? ""}
                    onChange={(e) => handleData("title", e.target.value)}
                    className='border-gray-300 border px-4 py-2 rounded-lg w-full outline-none'
                    required
                />
            </div>

            <div className='flex flex-col gap-1 '>
                <label className='text-gray-500 text-xs' htmlFor="product-short-description">Short Description  <span className='text-red-500 '>*</span></label>
                <input
                    type="text"
                    placeholder='Enter Short Description'
                    name='product-short-description'
                    id='product-short-description'
                    value={data?.shortDescription ?? ""}
                    onChange={(e) => handleData("shortDescription", e.target.value)}
                    className='border-gray-300 border px-4 py-2 rounded-lg w-full outline-none'
                    required
                />
            </div>

            <div className='flex flex-col gap-1 '>
                <label className='text-gray-500 text-xs' htmlFor="product-category">Category <span className='text-red-500 '>*</span></label>
                <select
                    name='product-category'
                    id='product-category'
                    value={data?.categoryId ?? ""}
                    onChange={(e) => handleData("categoryId", e.target.value)}
                    className='border-gray-300 border px-4 py-2 rounded-lg w-full outline-none'
                    required
                >
                    <option value="">Select Category</option>
                    {
                        categories?.map((category) => (
                            <option key={category._id} value={category._id}>
                                {category.name}
                            </option>
                        ))
                    }
                </select>
            </div>

            <div className='flex flex-col gap-1 '>
                <label className='text-gray-500 text-xs' htmlFor="product-brand">Brand <span className='text-red-500 '>*</span></label>
                <select
                    name='product-brand'
                    id='product-brand'
                    value={data?.brandId ?? ""}
                    onChange={(e) => handleData("brandId", e.target.value)}
                    className='border-gray-300 border px-4 py-2 rounded-lg w-full outline-none'
                    required
                >
                    <option value="">Select Brand</option>
                    {
                        brands?.map((brand) => (
                            <option key={brand._id} value={brand._id}>
                                {brand.name}
                            </option>
                        ))
                    }
                </select>
            </div>

            {/* Stock */}
            <div className='flex flex-col gap-1 '>
                <label className='text-gray-500 text-xs' htmlFor="product-stock">
                    Stock <span className='text-red-500 '>*</span>
                </label>
                <input
                    type="number"
                    placeholder="Enter Stock"
                    name="product-stock"
                    id="product-stock"
                    value={Number.isNaN(data?.stock) ? "" : data?.stock ?? ""}
                    onChange={(e) => {
                        const val = e.target.valueAsNumber;
                        handleData("stock", Number.isNaN(val) ? "" : val);
                    }}
                    className='border-gray-300 border px-4 py-2 rounded-lg w-full outline-none'
                    required
                />
            </div>

            {/* Price */}
            <div className='flex flex-col gap-1 '>
                <label className='text-gray-500 text-xs' htmlFor="product-price">
                    Price <span className='text-red-500 '>*</span>
                </label>
                <input
                    type="number"
                    placeholder='Enter Price'
                    name='product-price'
                    id='product-price'
                    value={Number.isNaN(data?.price) ? "" : data?.price ?? ""}
                    onChange={(e) => {
                        const val = e.target.valueAsNumber;
                        handleData("price", Number.isNaN(val) ? "" : val);
                    }}
                    className='border-gray-300 border px-4 py-2 rounded-lg w-full outline-none'
                    required
                />
            </div>

            {/* Sale Price */}
            <div className='flex flex-col gap-1 '>
                <label className='text-gray-500 text-xs' htmlFor="product-sale-price">
                    Sale Price <span className='text-red-500 '>*</span>
                </label>
                <input
                    type="number"
                    placeholder='Enter Sale Price'
                    name='product-sale-price'
                    id='product-sale-price'
                    value={Number.isNaN(data?.salePrice) ? "" : data?.salePrice ?? ""}
                    onChange={(e) => {
                        const val = e.target.valueAsNumber;
                        handleData("salePrice", Number.isNaN(val) ? "" : val);
                    }}
                    className='border-gray-300 border px-4 py-2 rounded-lg w-full outline-none'
                    required
                />
            </div>

            {/* is feature */}
            <div className='flex flex-col gap-1 '>
                <label className='text-gray-500 text-xs' htmlFor="product-is-featured-product">Is Featured Product<span className='text-red-500 '>*</span></label>
                <select
                    name='product-is-featured-product'
                    id='product-is-featured-product'
                    value={data?.isFeatured ?? false}
                    onChange={(e) => handleData("isFeatured", e.target.value === "true")}
                    className='border-gray-300 border px-4 py-2 rounded-lg w-full outline-none'
                    required
                >
                    <option value={false}>No</option>
                    <option value={true}>Yes</option>
                   
                </select>
            </div>


        </section>
    );
}
