"use client";
import { Heart, LogOut, Search, ShoppingCart, UserCircle2 } from 'lucide-react';
import { signOut, useSession } from 'next-auth/react';
import Link from 'next/link';
import React from 'react';
import HeaderClientButton from './HeaderClientButton';

export default function Header() {
  const { data: session, status } = useSession();

  const navLink = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about-us" },
    { name: "Contact", link: "/contact-us" },
  ];

  return (
    <nav className='sticky top-0 z-50 py-1 px-5 md:py-3 bg-indigo-100 border-b-2 border-indigo-400 md:px-16 flex items-center justify-between'>
      <Link href={'/'}>
        <img src="/logo.png" className='h-8 md:h-10' alt="shopnest-logo" />
      </Link>
      
      <div className='md:flex gap-4 items-center font-semibold hidden'>
        {navLink.map((item, i) => (
          <Link key={i} href={item.link}>
            <button className='text-sm px-4 py-2 rounded-lg hover:bg-gray-50'>{item.name}</button>
          </Link>
        ))}
      </div>
     <div className='flex gap-2'>
         <div className='flex items-center gap-2'>
        <Link href={`/search`}>
          <button title='Search Products' className='h-8 w-8 flex justify-center items-center rounded-full hover:bg-gray-50'>
          <Search size={20}/>
        </button>
        </Link>
        <HeaderClientButton />
        </div>

      {status === "authenticated" ? (
        <div className='flex flex-row items-center gap-4'>
          <img src={session?.user?.image} alt="profile" width={30} height={30} className='rounded-full' />
          {
            session?.user?.role === "admin" && (
              <Link href="/admin">
                <button className="btn btn-outline">Admin</button>
              </Link>
            )
          }
          <button
            onClick={() => signOut()}
            className='px-5 font-bold py-2 rounded-full'
          >
            <LogOut size={20} />
          </button>
        </div>
      ) : (
        
        <Link href="/login">
          <button title='Login' className='font-bold py-2 rounded-full'>
            <UserCircle2 />
          </button>
        </Link>
        
      )}
     </div>
     
    </nav>
  );
}
