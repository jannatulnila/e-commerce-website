"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";
import SocialLogin from "../login/components/SocialLogin";
import { signUpUser } from "@/app/actions/auth/signUpUser";
import { signIn } from "next-auth/react";

const NEXT_PUBLIC_IMGBB_API_KEY = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

export default function SignUpPage() {
  const router = useRouter();

  const handleSignUp = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    const imageFile = form.image.files[0];



    let photoURL = "";

    try {
      // 1. Upload image to ImgBB if provided
      if (imageFile) {
        const base64 = await toBase64(imageFile);
        const formData = new FormData();
        formData.append("key", NEXT_PUBLIC_IMGBB_API_KEY);
        formData.append("image", base64.replace(/^data:image\/[a-z]+;base64,/, ""));

        const res = await fetch("https://api.imgbb.com/1/upload", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        if (data.success) {
          photoURL = data.data.url;
        } else {
          toast.error("Image upload failed.");
          return;
        }
      }

      const payload = {
        name,
        email,
        password,
        image: photoURL,
        createdAt: new Date()
      };
      const result = await signUpUser(payload);


      if (result) {
        toast.success("Account created successfully!");
        const result = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });
        if (result?.ok) {
          router.push("/");

        }
        // router.push("/");
      } else {
        toast.error("Email already exists or failed to create account.");
      }
    } catch (error) {
      toast.error("Something went wrong.");
      console.error(error);
    }
  };

  // Convert image file to base64
  function toBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  }

  return (
    <main className="w-full flex justify-center items-center bg-gray-300 md:p-24 p-10 min-h-screen">
      <section className="flex gap-3">
        <div className=" flex flex-col gap-3 md:p-5 justify-center p-10 rounded-xl md:min-w-[500px] w-full">
          <img src="/svgs/Login-rafiki (2).svg" alt="" className="h-[300px]" />
        </div>
        <div className="bg-white flex flex-col gap-3 md:p-5 p-10 rounded-xl md:min-w-[450px] w-full">
          <h1 className="font-bold text-xl text-center">Sign Up</h1>
          <form onSubmit={handleSignUp} className="flex flex-col gap-3" encType="multipart/form-data">
            <input
              type="text"
              name="name"
              placeholder="Enter Your Name"
              required
              className="px-3 py-2 rounded border focus:outline-none w-full"
            />
            <input
              type="email"
              name="email"
              placeholder="Enter Your Email"
              required
              className="px-3 py-2 rounded border focus:outline-none w-full"
            />
            <input
              type="password"
              name="password"
              placeholder="Enter Your Password"
              required
              className="px-3 py-2 rounded border focus:outline-none w-full"
            />
            <input
              type="file"
              name="image"
              accept="image/*"
              className="px-3 py-2 rounded border focus:outline-none w-full"
            />
            <button type="submit" className="rounded w-full bg-gray-300 text-black px-3 py-2">
              Sign Up
            </button>
          </form>
          <p className="text-center mb-5">Or Sign In With</p>
          <SocialLogin></SocialLogin>
          <div>
            <Link href="/login">
              <button className="font-semibold text-blue-700 text-sm ">
                Already have an account? Login
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
