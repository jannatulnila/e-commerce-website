import Link from 'next/link';
import React from 'react';
import ListView from './components/ListView';

export default function page() {
    return <main className='flex flex-col gap-4 p-5'>
        <div className='flex justify-between items-center mt-10'>
            <h1> Products Page</h1>
            <Link  href={`/admin/products/form`}>
               <button className='bg-linear-to-t from-sky-500 to-indigo-500  text-white px-4 py-2 rounded-lg'>Create New </button>
            </Link>
        </div>
        <ListView />
    </main>
}

