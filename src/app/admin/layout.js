"use client";


import { useRouter } from "next/navigation";
import { useEffect } from "react";
import AdminLayout from "./components/AdminLayout";
import { useSession } from "next-auth/react";

export default function Layout({ children }) {
  return (
      <AdminChecking>{children}</AdminChecking>
  );
}

function AdminChecking({ children }){
  const { data: session } = useSession();
  const user = session?.user;
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);


  

  if (!user) {
    return (
      <div className="h-screen w-screen flex justify-center items-center">
        <h1>Please Login First!</h1>
      </div>
    );
  }

  return <AdminLayout>{children}</AdminLayout>;
}