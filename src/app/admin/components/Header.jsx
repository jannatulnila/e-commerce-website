"use client";

import { AlignJustify } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function Header({ toggleSidebar }) {
  const [user, setUser] = useState({
    name: "Admin User",
    email: "admin@example.com",
    image: "/default-avatar.png",
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/auth/session");
        const session = await res.json();
        if (session?.user) {
          setUser({
            name: session.user.name,
            email: session.user.email,
            image: session.user.image || "/default-avatar.png",
          });
        }
      } catch (err) {
        console.error("Failed to fetch session:", err);
      }
    };

    fetchUser();
  }, []);

  return (
    <section className="fixed w-full top-0 z-50 flex items-center bg-white border-b px-4 py-3">
      {/* Left: Toggle button and title */}
        <div className="flex justify-center items-center md:hidden">
          <button onClick={toggleSidebar}>
            <AlignJustify />
          </button>
        </div>
        <div className="flex  w-full justify-between items-center pr-0 md:pr-[250px]">
          <h1 className="text-xl font-semibold">Dashboard </h1>
       
            <div className="flex gap-2 items-center">
              <div className="md:flex flex-col items-end hidden">
                <p className="font-semibold text-gray-800">{user.name}</p>
              <p className="text-sm text-gray-500 break-words">{user.email}</p>
              </div>
           
            <Image
              src={user.image}
              alt="User"
              width={40}
              height={40}
              className="rounded-full cursor-pointer border-2 border-gray-300"
            />
             </div>
        </div>

    </section>
  );
}
