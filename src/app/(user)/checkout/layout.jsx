// "use client"

// import { useSession } from 'next-auth/react';
// import { useSearchParams } from 'next/navigation';
// import React from 'react';

// export default function Layout({children}) {
//     const searchParams = useSearchParams();
//     const type = searchParams.get("type");
//     const productId = searchParams.get("productId")

//     const {data} = useSession()

//     if(type === "cart" && (!data?.carts || data?.carts?.length === 0 )){
//          return <div>
//             <h1>Your cart is empty</h1>
//          </div>
//     }
//     if(type ==="buynow" && !productId){
//         return <div>
//             <h2>product not found!</h2>
//         </div>
//     }
//     return <> {children} </>

// }

// "use client";

// import { useSession } from "next-auth/react";
// import { useSearchParams } from "next/navigation";

// export default function Layout({ children }) {
//   const { data } = useSession();
//   const searchParams = useSearchParams();

//   const type = searchParams.get("type");
//   const productId = searchParams.get("productId");

//   // Handle empty cart
//   if (type === "cart" && (!data?.carts || data.carts.length === 0)) {
//     return (
//       <div className="p-6">
//         <h1 className="text-lg font-semibold">Your cart is empty</h1>
//       </div>
//     );
//   }

//   // Handle invalid buynow
//   if (type === "buynow" && !productId) {
//     return (
//       <div className="p-6">
//         <h2 className="text-lg font-semibold">Product not found!</h2>
//       </div>
//     );
//   }

//   return <>{children}</>;
// }

// "use client";

// import { useSession } from "next-auth/react";
// import { useSearchParams } from "next/navigation";

// export default function Layout({ children }) {

//   return <>{children}</>;
// }


// "use client";

// import { useSession } from "next-auth/react";
// import { useSearchParams } from "next/navigation";

// export default function Layout({ children }) {
//   const searchParams = useSearchParams();
//   const type = searchParams.get("type");
//   const productId = searchParams.get("productId");

//   const { data: session } = useSession();
//   const { data: userData, isLoading } = useUser({ uid: session?.user?.id }); // fetch from Mongo/Firestore

//   if (isLoading) {
//     return <p>Loading...</p>;
//   }

//   if (type === "cart" && (!userData?.carts || userData.carts.length === 0)) {
//     return (
//       <div>
//         <h1>Your cart is empty</h1>
//       </div>
//     );
//   }

//   if (type === "buynow" && !productId) {
//     return (
//       <div>
//         <h2>Product not found!</h2>
//       </div>
//     );
//   }

//   return <>{children}</>;
// }

"use client"
export default function Layout({ children }) {
  return <>{children}</>;
}