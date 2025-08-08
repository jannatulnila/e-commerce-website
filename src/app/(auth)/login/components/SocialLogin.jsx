"use client";
import { signIn, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import toast from 'react-hot-toast';
import { BsGithub } from "react-icons/bs";
import { FcGoogle } from "react-icons/fc";


export default function SocialLogin() {
    const router= useRouter();
    const session = useSession();
   

     const handleSocialLogin= async(ProviderName)=>{
      await signIn(ProviderName);
    
    }

    useEffect(()=>{
        if(session?.data?.user){     
           
            toast.success("Logged In Successfully")
            router.push("/");
        }
    },[session])

    if(session.loading) return <p>loading...</p>
    return (
        <div className='flex items-center justify-center gap-4'>
            
           <p onClick={()=>handleSocialLogin("google")} className='bg-slate-200 rounded-full p-3'><FcGoogle /></p> 
           <p onClick={()=>handleSocialLogin("github")} className='bg-slate-200 rounded-full p-3'><BsGithub /></p> 
        </div>
    );
}

