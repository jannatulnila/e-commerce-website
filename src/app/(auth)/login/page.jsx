"use client";
import Link from "next/link";
import { signIn } from "next-auth/react";
import React, { useState } from "react";
import toast from "react-hot-toast";
import SocialLogin from "./components/SocialLogin";
import { useRouter } from "next/navigation";

export default function Page() {
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        try {
            const response = await signIn("credentials", {
                email,
                password,
                callbackUrl:"/",
               
            });
            if (response.ok) {
                 toast.success("Logged In Successfully");
                router.push("/");
                form.reset();
                
            }else{
               toast.error("Invalid email or password");
            }

        } catch (error) {__
            toast.error("Invalid email or password");
        }

    };

    return (
        <main className="w-full flex justify-center items-center bg-gray-300 md:p-24 p-10">
            <section className="flex flex-row  gap-3">
                <div className=" flex flex-col gap-3 md:p-5 justify-center p-10 rounded-xl md:min-w-[500px] w-full">
                    <img src="/svgs/Login-rafiki (2).svg" alt="" className="h-[300px]" />
                </div>
                <div className="bg-white flex flex-col md:p-5 p-10 rounded-xl md:min-w-[400px] w-full">
                    <h1 className="font-bold text-xl">Login With Email</h1>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter Your Email"
                            className="px-3 py-2 rounded border focus:outline-none w-full"
                            required
                        />
                        <input
                            type="password"
                            name="password"
                            placeholder="Enter Your Password"
                            className="px-3 py-2 rounded border focus:outline-none w-full"
                            required
                        />
                        <Link href={`/forget-Password`}>
                            <button
                                type="button"
                                className="font-semibold text-indigo-500 text-sm"
                            >
                                Forgot Password?
                            </button>
                        </Link>
                        <button
                            type="submit"
                            className="rounded w-full bg-linear-to-t from-sky-500 to-indigo-500  px-3 py-2"
                        >
                            Login
                        </button>
                    </form>
                        <p className="text-center mb-5">Or Sign In With</p>
                       <SocialLogin></SocialLogin>
                    <div className="text-center">
                        <Link href={`/signUp`}>
                            <button className="font-semibold text-indigo-500 text-sm">
                                New? Create Account
                            </button>
                        </Link>
                    </div>
                    
                </div>
            </section>
        </main>
    );
}
