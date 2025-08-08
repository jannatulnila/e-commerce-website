import React from 'react';

export default function Images({ data, featureImage, setFeatureImage, imageList, setImageList }) {
    console.log(data)
    return (
        <section className='flex-1 flex flex-col gap-3 bg-white border border-gray-100 p-4 rounded-xl'>
            <h1 className='font-semibold'>Images </h1>

            <div className='flex flex-col gap-1 '>
                {data?.image && !featureImage && (
                    <div className='flex justify-center'>
                        <img className='h-20 object-cover rounded-lg' src={data?.image} alt="" />
                    </div>
                )}
                {featureImage &&
                    <div className='flex justify-center'>
                        <img className='h-20 object-cover rounded-lg' src={URL.createObjectURL(featureImage)} alt="" />
                    </div>}
                <label className='text-gray-500 text-xs' htmlFor="product-feature-image">Feature Image <span className='text-red-500 '>*</span></label>
                <input
                    type="file"
                    name='product-feature-image'
                    id='product-feature-image'
                    onChange={(e) => {
                        if (e.target.files.length > 0) {
                            setFeatureImage(e.target.files[0])
                        }
                    }}
                    className='border-gray-300 border px-4 py-2 rounded-lg w-full outline-none'
                    required
                />
            </div>
            <div className='flex flex-col gap-1 '>
                {imageList?.length === 0 && data?.images?.length !== 0 && (
                    <div className='flex flex-wrap gap-3'>
                        {
                            data?.images?.map((img, i) => {
                                return <div key={i}>
                                    <img
                                        className='w-20 object-cover rounded-lg'
                                        src={img} alt=""
                                    />
                                </div>
                            })
                        }
                    </div>
                )}

                {
                    imageList?.length > 0 && <div className='flex flex-wrap gap-3'>
                        {
                            imageList.map((img, i) => {
                                return <div key={i}>
                                    <img
                                        className='w-20 object-cover rounded-lg'
                                        src={URL.createObjectURL(img)} alt=""
                                    />
                                </div>
                            })
                        }
                    </div>
                }
                <label className='text-gray-500 text-xs' htmlFor="product-images">Images <span className='text-red-500 '>*</span></label>
                <input
                    type="file"
                    name='product-images'
                    id='product-images'
                    multiple
                    // onChange={(e) => {
                    //     const newFiles = [];

                    //     for (let i = 0; i < e.target.files.length > 0; i++) {
                    //         newFiles.push(e.target.files[i])
                    //     }
                    //     setImageList(newFiles)
                    // }}

                    onChange={(e) => {
                        const newFiles = [];
                        for (let i = 0; i < e.target.files.length; i++) {
                            newFiles.push(e.target.files[i]);
                        }
                        setImageList(newFiles);
                    }}
                    className='border-gray-300 border px-4 py-2 rounded-lg w-full outline-none'
                    required
                />
            </div>
        </section>
    )
}

