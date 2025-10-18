// "use client";

// import { useEffect, useState } from "react";
// import { useSession } from "next-auth/react";
// import Image from "next/image";
// import Link from "next/link";

// export default function Page() {
//   const { data: session } = useSession();
//   const [cartItems, setCartItems] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (session?.user) {
//       fetchCart();
//     }
//   }, [session]);

//   const fetchCart = async () => {
//     const res = await fetch("/api/cart");
//     const data = await res.json();
//     setCartItems(data);
//     setLoading(false);
//   };

//   const updateQuantity = async (productId, newQty) => {
//     const res = await fetch("/api/cart", {
//       method: "PATCH",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ productId, quantity: newQty }),
//     });

//     if (res.ok) {
//       fetchCart();
//     }
//   };

//   const deleteFromCart = async (productId) => {
//     const res = await fetch("/api/cart", {
//       method: "DELETE",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ productId }),
//     });

//     if (res.ok) {
//       fetchCart();
//     }
//   };

//   if (!session?.user) return <p className="text-center p-10">Please login to view your cart.</p>;
//   if (loading) return <p className="text-center p-10">Loading...</p>;

//   return (
//     <section className="max-w-5xl mx-auto gap-5 p-5">
//       <h1 className="text-2xl font-bold mb-5">My Cart</h1>

//       {cartItems.length === 0 ? (
//         <p>No items in cart.</p>
//       ) : (
//         <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
//           {cartItems.map((item) => (
//             <div key={item._id} className="border rounded-lg p-4 flex gap-4 items-center">
//               <img
//                 src={item.product?.image}
//                 alt={item.product?.title}
//                 className="w-24 h-24 object-contain rounded"
//               />
//               <div className="flex flex-col gap-1 w-full">
//                 <Link href={`/products/${item.product?._id}`}>
//                   <h2 className="font-semibold text-lg">{item.product?.title}</h2>
//                 </Link>
//                 <p className="text-green-600 font-semibold">${item.product?.salePrice}</p>
//                 <p className="text-gray-500 text-sm">{item.product?.shortDescription}</p>

//                 <div className="flex items-center gap-2 mt-2">
//                   <button
//                     onClick={() => updateQuantity(item.product?._id, item.quantity - 1)}
//                     disabled={item.quantity <= 1}
//                     className="px-2 bg-gray-200 rounded"
//                   >-</button>
//                   <span className="px-2">{item.quantity}</span>
//                   <button
//                     onClick={() => updateQuantity(item.product?._id, item.quantity + 1)}
//                     className="px-2 bg-gray-200 rounded"
//                   >+</button>
//                 </div>

//                 <button
//                   onClick={() => deleteFromCart(item.product?._id)}
//                   className="mt-2 text-sm bg-red-500 px-1 py-2"
//                 >
//                   Remove
//                 </button>
//               </div>
//             </div>
            
//           ))}
          
//         </div>
        
//       )}
     
//        <div className="flex justify-center mt-5 items-center">
//         <Link href={`/checkout?type=cart`}>
//          <button className="bg-gradient-to-t from-sky-500 to-indigo-500 items-center justify-center w-full text-white rounded px-5 py-2 hover:bg-blue-700 disabled:opacity-50">Check Out</button>
//       </Link>
//       </div>
//     </section>
    
//   );
// }



"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function CartPage() {
  const { data: session } = useSession();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session?.user) {
      fetchCart();
    }
  }, [session]);

  const fetchCart = async () => {
    const res = await fetch("/api/cart");
    const data = await res.json();
    setCartItems(data);
    setLoading(false);
  };

  const updateQuantity = async (productId, newQty) => {
    if (newQty < 1) return;
    const res = await fetch("/api/cart", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, quantity: newQty }),
    });

    if (res.ok) {
      fetchCart();
    }
  };

  const deleteFromCart = async (productId) => {
    const res = await fetch("/api/cart", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });

    if (res.ok) {
      fetchCart();
    }
  };

  if (!session?.user)
    return <p className="text-center p-10">Please login to view your cart.</p>;
  if (loading) return <p className="text-center p-10">Loading...</p>;

  const grandTotal = cartItems.reduce(
    (acc, item) => acc + item.product?.salePrice * item.quantity,
    0
  );

  const handleCheckout = async () => {
  const res = await fetch("/api/checkout", {
    method: "POST",
  });

  const data = await res.json();
  if (res.ok) {
    alert("Order placed successfully!");
    // Redirect to order confirmation page
    window.location.href = `/orders/${data.orderId}`;
  } else {
    alert(data.error || "Failed to checkout");
  }
};


  return (
    <section className="max-w-5xl mx-auto gap-5 p-5">
      <h1 className="text-2xl font-bold mb-5">My Cart</h1>

      {cartItems.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="border rounded-lg p-4 flex gap-4 items-center"
              >
                <img
                  src={item.product?.image}
                  alt={item.product?.title}
                  className="w-24 h-24 object-contain rounded"
                />
                <div className="flex flex-col gap-1 w-full">
                  <Link href={`/products/${item.product?._id}`}>
                    <h2 className="font-semibold text-lg">
                      {item.product?.title}
                    </h2>
                  </Link>

                  {/* Price */}
                  <div className="flex items-center gap-3">
                    <p className="text-green-600 font-semibold">
                      ${item.product?.salePrice * item.quantity}
                    </p>
                    <p className="text-gray-400 text-sm">
                      (${item.product?.salePrice} each)
                    </p>
                  </div>

                  <p className="text-gray-500 text-sm">
                    {item.product?.shortDescription}
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() =>
                        updateQuantity(item.product?._id, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                      className="px-2 bg-gray-200 rounded"
                    >
                      -
                    </button>
                    <span className="px-2">{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.product?._id, item.quantity + 1)
                      }
                      className="px-2 bg-gray-200 rounded"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => deleteFromCart(item.product?._id)}
                    className="mt-2 text-sm bg-red-500 text-white rounded px-2 py-1"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Grand Total */}
          <div className="flex justify-between items-center mt-5 border-t pt-4">
            <h2 className="text-xl font-bold">Grand Total:</h2>
            <p className="text-2xl font-bold text-green-600">${grandTotal}</p>
          </div>

          {/* Checkout Button */}
          <div className="flex justify-center mt-5 items-center">
            <Link href={`/checkout?type=cart`}>
              <button className="bg-gradient-to-t from-sky-500 to-indigo-500 items-center justify-center w-full text-white rounded px-5 py-2 hover:bg-blue-700 disabled:opacity-50">
                Check Out
              </button>
            </Link>
          </div>
        </>
      )}
    </section>
  );
}
