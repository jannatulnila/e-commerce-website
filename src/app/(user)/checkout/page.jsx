// "use client";

// import { useSession } from "next-auth/react";
// import { useSearchParams } from "next/navigation";

// export default async function Page(params) {

//      const { productId } = await params;


//   const productRes = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/products/${productId}`, {
//     cache: "no-store",
//   });

//   console.log("Product response status:", productRes.status);

//   if (!productRes.ok) {
//     return <div>Failed to load product</div>;
//   }

//   const product = await productRes.json();
//   const { data } = useSession();
//   const searchParams = useSearchParams();

//   const type = searchParams.get("type");

//   // Products to checkout
//   const productIdsList =
//     type === "buynow" ? [productId] : data?.carts?.map((item) => item._id) || [];

//   return (
//     <main className="p-6">
//       <h1 className="text-2xl font-bold mb-4">Checkout</h1>

//       {productIdsList.length > 0 ? (
//         <ul className="space-y-3">
//           {productIdsList.map((id) => (
//             <li key={id} className="p-4 bg-gray-100 rounded-lg shadow">
//               <span className="font-medium">Product ID:</span> {id}
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p className="text-gray-500">No products to checkout.</p>
//       )}
//     </main>
//   );
// }


// "use client";

// import { useEffect, useState } from "react";
// import { useSession } from "next-auth/react";

// export default function CheckoutPage() {
//   const { data: session } = useSession();
//   const [cartItems, setCartItems] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (session?.user) fetchCart();
//   }, [session]);

//   const fetchCart = async () => {
//     const res = await fetch("/api/cart");
//     const data = await res.json();
//     setCartItems(data);
//     setLoading(false);
//   };

//   if (!session?.user) return <p className="p-10 text-center">Please login to checkout.</p>;
//   if (loading) return <p className="p-10 text-center">Loading...</p>;
//   if (!cartItems.length) return <p className="p-10 text-center">Your cart is empty.</p>;

//   const grandTotal = cartItems.reduce(
//     (acc, item) => acc + item.product?.salePrice * item.quantity,
//     0
//   );

//   const handlePayment = async () => {
//     const res = await fetch("/api/create-checkout-session", { method: "POST" });
//     const data = await res.json();
//     if (data.url) {
//       window.location.href = data.url; // redirect to Stripe checkout
//     } else {
//       alert(data.error || "Failed to proceed to payment");
//     }
//   };

//   return (
//     <section className="max-w-5xl mx-auto p-5">
//       <h1 className="text-2xl font-bold mb-5">Checkout</h1>

//       <div className="grid gap-4">
//         {cartItems.map((item) => (
//           <div key={item._id} className="border rounded-lg p-4 flex justify-between">
//             <div>
//               <h2 className="font-semibold">{item.product?.title}</h2>
//               <p className="text-gray-500 text-sm">
//                 ${item.product?.salePrice} x {item.quantity}
//               </p>
//             </div>
//             <p className="text-green-600 font-semibold">
//               ${item.product?.salePrice * item.quantity}
//             </p>
//           </div>
//         ))}
//       </div>

//       <div className="flex justify-between items-center mt-5 border-t pt-4">
//         <h2 className="text-xl font-bold">Total:</h2>
//         <p className="text-2xl font-bold text-green-600">${grandTotal}</p>
//       </div>

//       <div className="flex justify-center mt-5">
//         <button
//           onClick={handlePayment}
//           className="bg-gradient-to-t from-sky-500 to-indigo-500 w-full text-white rounded px-5 py-2 hover:bg-blue-700"
//         >
//           Pay Now
//         </button>
//       </div>
//     </section>
//   );
// }


// "use client";

// import { useEffect, useState } from "react";
// import { useSession } from "next-auth/react";
// import { CheckSquare2Icon, Square } from "lucide-react";
// import { useRouter } from "next/navigation";
// import toast from "react-hot-toast";
// import confetti from "canvas-confetti";

// export default function CheckoutPage() {
//     const { data: session } = useSession();
//     const [cartItems, setCartItems] = useState([]);
//     const [loading, setLoading] = useState(true); // for cart fetch
//     const [placingOrder, setPlacingOrder] = useState(false);
//     const [paymentMode, setPaymentMode] = useState("prepaid");
//     const [address, setAddress] = useState({})
//     const router = useRouter()

//     const handleAddress = (key, value) => {
//         setAddress({ ...address ?? {}, [key]: value })
//     }

//     // const handlePlaceOrder = async () => {

//     //     const res = await fetch("/api/checkout", {
//     //         method: "POST",
//     //         headers: { "Content-Type": "application/json" },
//     //         body: JSON.stringify({
//     //             address,
//     //             paymentMode,
//     //         }),
//     //     });
//     //     console.log("Placing order with:", { address, paymentMode });

//     //     const data = await res.json();
//     //     if (data.success) {
//     //         alert("Order placed successfully! ✅");
//     //         router.push("/account")
//     //     } else {
//     //         alert(data.error || "Failed to place order");
//     //     }
//     // }



//     // useEffect(() => {
//     //     if (session?.user) fetchCart();
//     // }, [session]);

//     const handlePlaceOrder = async () => {
//   setPlacingOrder(true);
//   try {
//     const res = await fetch("/api/checkout", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ address, paymentMode }),
//     });

//     const data = await res.json();

//     if(paymentMode === "prepaid"){
        
//     }else{

//     }

//     if (res.ok) {
//   toast.success("Order placed successfully! ");
//   confetti()
//   router.push("/account");
// } else {
//   alert(data.error || "Failed to place order");
// }
//   } catch (err) {
//     console.error("Checkout error:", err);
//     alert("Something went wrong");
//   }
//   setPlacingOrder(false);
// };


//     useEffect(() => {
//         if (session?.user) {
//             fetchCart();

//             // prefill email in address
//             setAddress((prev) => ({
//                 ...prev,
//                 email: session.user.email,
//             }));
//         }
//     }, [session]);

//     const fetchCart = async () => {
//         const res = await fetch("/api/cart");
//         const data = await res.json();
//         setCartItems(data);
//         setLoading(false);
//     };

//     if (!session?.user)
//         return <p className="p-10 text-center">Please login to checkout.</p>;
//     if (loading)
//         return <p className="p-10 text-center">Loading...</p>;
//     if (!cartItems.length)
//         return <p className="p-10 text-center">Your cart is empty.</p>;

//     const grandTotal = cartItems.reduce(
//         (acc, item) => acc + item.product?.salePrice * item.quantity,
//         0
//     );

//     const handlePayment = async () => {
//         const res = await fetch("/api/create-checkout-session", { method: "POST" });
//         const data = await res.json();
//         if (data.url) {
//             window.location.href = data.url; // redirect to Stripe checkout
//         } else {
//             alert(data.error || "Failed to proceed to payment");
//         }
//     };

//     return (
//         <section className="py-5" >
//             <h1 className="text-xl text-center font-bold mt-4">Checkout </h1>
//             <div className="flex flex-col  md:flex-row gap-3">
//                 <div className="flex-1 flex flex-col gap-3 border rounded-xl p-4">
//                     <h1 className="text-xl font-bold">Shipping details</h1>
//                     <div className="flex flex-col gap-2">
//                         <input
//                             type="text"
//                             placeholder="Full Name"
//                             value={address?.name ?? ""}
//                             onChange={(e) => {
//                                 handleAddress("name", e.target.value)
//                             }}
//                             className="border px-4 py-2  rounded-lg w-full focus:outline-none" />
//                         <input
//                             type="tel"
//                             placeholder="Mobile Number"
//                             value={address?.mobile ?? ""}
//                             onChange={(e) => {
//                                 handleAddress("mobile", e.target.value)
//                             }}
//                             className="border px-4 py-2  rounded-lg w-full focus:outline-none" />
//                         <input
//                             type="email"
//                             placeholder="Email"
//                             value={address?.email ?? ""}
//                             onChange={(e) => {
//                                 handleAddress("email", e.target.value)
//                             }}
//                             className="border px-4 py-2  rounded-lg w-full focus:outline-none"
//                             readOnly />
//                         <input
//                             type="text"
//                             placeholder="Enter Address Line 1"
//                             value={address?.addressline1 ?? ""}
//                             onChange={(e) => {
//                                 handleAddress("addressline1", e.target.value)
//                             }}
//                             className="border px-4 py-2  rounded-lg w-full focus:outline-none" />
//                         <input
//                             type="text"
//                             placeholder="Enter Address Line 2"
//                             value={address?.addressline2 ?? ""}
//                             onChange={(e) => {
//                                 handleAddress("addressline2", e.target.value)
//                             }}
//                             className="border px-4 py-2  rounded-lg w-full focus:outline-none" />
//                         <input
//                             type="text"
//                             placeholder="Enter pincode"
//                             value={address?.pincode ?? ""}
//                             onChange={(e) => {
//                                 handleAddress("pincode", e.target.value)
//                             }}
//                             className="border px-4 py-2  rounded-lg w-full focus:outline-none" />
//                         <input
//                             type="text"
//                             placeholder="Enter City"
//                             value={address?.city ?? ""}
//                             onChange={(e) => {
//                                 handleAddress("city", e.target.value)
//                             }}
//                             className="border px-4 py-2  rounded-lg w-full focus:outline-none" />
//                         <textarea
//                             type="text"
//                             placeholder="Notes about your order, e.g special not for delivery"
//                             value={address?.orderNote ?? ""}
//                             onChange={(e) => {
//                                 handleAddress("orderNote", e.target.value)
//                             }}
//                             className="border px-4 py-2  rounded-lg w-full focus:outline-none" />
//                     </div>

//                 </div>
//                 <div className="flex-1 border rounded-xl p-4">
//                     <div className="grid gap-4">
//                         {cartItems.map((item) => (
//                             <div
//                                 key={item._id}
//                                 className="border rounded-lg p-4 flex justify-between items-center gap-4"
//                             >
//                                 {/* Product Image */}
//                                 <img
//                                     src={item.product?.image}
//                                     alt={item.product?.title}
//                                     className="w-10 h-10 object-contain rounded"
//                                 />

//                                 <div className="flex-1">
//                                     <h2 className="font-semibold">{item.product?.title}</h2>
//                                     <p className="text-gray-500 text-sm">
//                                         ${item.product?.salePrice} x {item.quantity}
//                                     </p>
//                                 </div>

//                                 <p className="text-green-600 font-semibold">
//                                     ${item.product?.salePrice * item.quantity}
//                                 </p>
//                             </div>
//                         ))}
//                     </div>

//                     <div className="flex justify-between items-center mt-5 border-t pt-4">
//                         <h2 className="text-xl font-bold">Total:</h2>
//                         <p className="text-2xl font-bold text-green-600">${grandTotal}</p>
//                     </div>
//                     <div className="flex flex-col gap-3 rounded-xl p-4 border pt-4">
//                         <div className="flex flex-col md:flex-row items-center justify-between">
//                             <h1>Payment Mode</h1>
//                             <div className="flex items-center gap-3">
//                                 <button onClick={() => {
//                                     setPaymentMode("prepaid")
//                                 }} className="flex items-center gap-1 text-xs">
//                                     {paymentMode === "prepaid" && <CheckSquare2Icon className="text-blue-500" size={13} />}
//                                     {paymentMode === "cod" && <Square size={13} />} Prepaid
//                                 </button>
//                                 <button
//                                     onClick={() => {
//                                         setPaymentMode("cod")
//                                     }}
//                                     className="flex items-center gap-1 text-xs">
//                                     {paymentMode === "prepaid" && <Square size={13} />}
//                                     {paymentMode === "cod" && <CheckSquare2Icon className="text-blue-500" size={13} />} Cash On Delivery
//                                 </button>
//                             </div>
//                         </div>
//                         <div className="flex gap-1 items-center">
//                             <CheckSquare2Icon className="text-blue-500" size={13} />
//                             <h4 className="text-xs text-gray-600 ">I agree with the{" "}
//                                 <span className="text-blue-700">terms and conditions</span>
//                             </h4>
//                         </div>

//                       <button
//   disabled={placingOrder}
//   onClick={handlePlaceOrder}
//   className="bg-gradient-to-t from-sky-500 to-indigo-500 items-center justify-center w-full text-white rounded px-5 py-2 hover:bg-blue-700 disabled:opacity-50"
// >
//   {placingOrder ? "Placing Order..." : "Place Order"}
// </button>


//                         {/* <button
//                             disabled={loading}   // ✅ correct attribute
//                             onClick={handlePlaceOrder}
//                             className="bg-gradient-to-t from-sky-500 to-indigo-500 items-center justify-center w-full text-white rounded px-5 py-2 hover:bg-blue-700 disabled:opacity-50"
//                         >
//                             {loading ? "Placing Order..." : "Place Order"}
//                         </button> */}
//                     </div>
//                 </div>
//             </div>


//         </section>
//     );
// }


// "use client";

// import { useEffect, useState } from "react";
// import { useSession } from "next-auth/react";
// import { CheckSquare2Icon, Square } from "lucide-react";
// import { useRouter, useSearchParams } from "next/navigation";
// import toast from "react-hot-toast";
// import confetti from "canvas-confetti";

// export default function CheckoutPage() {
//   const { data: session } = useSession();
//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [placingOrder, setPlacingOrder] = useState(false);
//   const [paymentMode, setPaymentMode] = useState("prepaid");
//   const [address, setAddress] = useState({});
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const type = searchParams.get("type"); // cart | buynow
//   const productId = searchParams.get("productId");

//   const handleAddress = (key, value) => {
//     setAddress({ ...address, [key]: value });
//   };

//   // Fetch cart OR single product depending on type
//   useEffect(() => {
//     if (!session?.user) return;

//     if (type === "cart") {
//       fetchCart();
//     } else if (type === "buynow" && productId) {
//       fetchSingleProduct(productId);
//     }

//     // prefill email
//     setAddress((prev) => ({
//       ...prev,
//       email: session?.user?.email,
//     }));
//   }, [session, type, productId]);

//   const fetchCart = async () => {
//     const res = await fetch("/api/cart");
//     const data = await res.json();
//     setItems(data);
//     setLoading(false);
//   };

//   const fetchSingleProduct = async (id) => {
//     const res = await fetch(`/api/products/${id}`);
//     const product = await res.json();
//     setItems([{ product, quantity: 1 }]); // wrap like cart item
//     setLoading(false);
//   };

//   const handlePlaceOrder = async () => {
//     setPlacingOrder(true);
//     try {
//       const res = await fetch("/api/checkout", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ address, paymentMode, items, type }),
//       });

//       const data = await res.json();
//       if (res.ok) {
//         toast.success("Order placed successfully!");
//         confetti();
//         router.push("/account");
//       } else {
//         alert(data.error || "Failed to place order");
//       }
//     } catch (err) {
//       console.error("Checkout error:", err);
//       alert("Something went wrong");
//     }
//     setPlacingOrder(false);
//   };

//   if (!session?.user)
//     return <p className="p-10 text-center">Please login to checkout.</p>;
//   if (loading) return <p className="p-10 text-center">Loading...</p>;
//   if (!items.length)
//     return <p className="p-10 text-center">No items to checkout.</p>;

//   const grandTotal = items.reduce(
//     (acc, item) => acc + item.product?.salePrice * item.quantity,
//     0
//   );

//   return (
//     <section className="py-5">
//       <h1 className="text-xl text-center font-bold mt-4">Checkout</h1>
//       <div className="flex flex-col md:flex-row gap-3">
//         {/* Address Form */}
//         <div className="flex-1 flex flex-col gap-3 border rounded-xl p-4">
//           <h1 className="text-xl font-bold">Shipping details</h1>
//           <div className="flex flex-col gap-2">
//             <input
//               type="text"
//               placeholder="Full Name"
//               value={address?.name ?? ""}
//               onChange={(e) => handleAddress("name", e.target.value)}
//               className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//             />
//             <input
//               type="tel"
//               placeholder="Mobile Number"
//               value={address?.mobile ?? ""}
//               onChange={(e) => handleAddress("mobile", e.target.value)}
//               className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//             />
//             <input
//               type="email"
//               placeholder="Email"
//               value={address?.email ?? ""}
//               readOnly
//               className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//             />
//             <input
//               type="text"
//               placeholder="Address Line 1"
//               value={address?.addressline1 ?? ""}
//               onChange={(e) => handleAddress("addressline1", e.target.value)}
//               className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//             />
//             <input
//               type="text"
//               placeholder="City"
//               value={address?.city ?? ""}
//               onChange={(e) => handleAddress("city", e.target.value)}
//               className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//             />
//           </div>
//         </div>

//         {/* Order Summary */}
//         <div className="flex-1 border rounded-xl p-4">
//           <div className="grid gap-4">
//             {items.map((item, i) => (
//               <div
//                 key={i}
//                 className="border rounded-lg p-4 flex justify-between items-center gap-4"
//               >
//                 <img
//                   src={item.product?.image}
//                   alt={item.product?.title}
//                   className="w-10 h-10 object-contain rounded"
//                 />
//                 <div className="flex-1">
//                   <h2 className="font-semibold">{item.product?.title}</h2>
//                   <p className="text-gray-500 text-sm">
//                     ${item.product?.salePrice} x {item.quantity}
//                   </p>
//                 </div>
//                 <p className="text-green-600 font-semibold">
//                   ${item.product?.salePrice * item.quantity}
//                 </p>
//               </div>
//             ))}
//           </div>

//           <div className="flex justify-between items-center mt-5 border-t pt-4">
//             <h2 className="text-xl font-bold">Total:</h2>
//             <p className="text-2xl font-bold text-green-600">${grandTotal}</p>
//           </div>

//           {/* Payment & Place Order */}
//           <div className="flex flex-col gap-3 mt-4">
//             <div className="flex items-center gap-3">
//               <button
//                 onClick={() => setPaymentMode("prepaid")}
//                 className="flex items-center gap-1 text-xs"
//               >
//                 {paymentMode === "prepaid" ? (
//                   <CheckSquare2Icon className="text-blue-500" size={13} />
//                 ) : (
//                   <Square size={13} />
//                 )}
//                 Prepaid
//               </button>
//               <button
//                 onClick={() => setPaymentMode("cod")}
//                 className="flex items-center gap-1 text-xs"
//               >
//                 {paymentMode === "cod" ? (
//                   <CheckSquare2Icon className="text-blue-500" size={13} />
//                 ) : (
//                   <Square size={13} />
//                 )}
//                 Cash On Delivery
//               </button>
//             </div>

//             <button
//               disabled={placingOrder}
//               onClick={handlePlaceOrder}
//               className="bg-gradient-to-t from-sky-500 to-indigo-500 w-full text-white rounded px-5 py-2 hover:bg-blue-700 disabled:opacity-50"
//             >
//               {placingOrder ? "Placing Order..." : "Place Order"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


// "use client";

// import { useEffect, useState } from "react";
// import { useSession } from "next-auth/react";
// import { CheckSquare2Icon, Square } from "lucide-react";
// import { useRouter, useSearchParams } from "next/navigation";
// import toast from "react-hot-toast";
// import confetti from "canvas-confetti";
// import { loadStripe } from "@stripe/stripe-js";

// // Load Stripe
// const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

// export default function CheckoutPage() {
//   const { data: session } = useSession();
//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [placingOrder, setPlacingOrder] = useState(false);
//   const [paymentMode, setPaymentMode] = useState("prepaid");
//   const [address, setAddress] = useState({});
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const type = searchParams.get("type"); // cart | buynow
//   const productId = searchParams.get("productId");

//   const handleAddress = (key, value) => {
//     setAddress({ ...address, [key]: value });
//   };

//   // Fetch cart OR single product depending on type
//   useEffect(() => {
//     if (!session?.user) return;

//     if (type === "cart") {
//       fetchCart();
//     } else if (type === "buynow" && productId) {
//       fetchSingleProduct(productId);
//     }

//     // prefill email
//     setAddress((prev) => ({
//       ...prev,
//       email: session?.user?.email,
//     }));
//   }, [session, type, productId]);

//   const fetchCart = async () => {
//     try {
//       const res = await fetch("/api/cart");
//       const data = await res.json();
//       setItems(data);
//     } catch (err) {
//       console.error("Fetch cart error:", err);
//       toast.error("Failed to load cart");
//     }
//     setLoading(false);
//   };

//   const fetchSingleProduct = async (id) => {
//     try {
//       const res = await fetch(`/api/products/${id}`);
//       const product = await res.json();
//       setItems([{ product, quantity: 1 }]);
//     } catch (err) {
//       console.error("Fetch product error:", err);
//       toast.error("Failed to load product");
//     }
//     setLoading(false);
//   };

//   // Stripe Checkout
//   const handleStripeCheckout = async () => {
//     if (!items.length) return alert("No items to checkout");

//     setPlacingOrder(true);
//     try {
//       const stripe = await stripePromise;

//       const res = await fetch("/api/create-checkout-session", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ items, address }),
//       });

//       const data = await res.json();

//       if (data.url) {
//         window.location.href = data.url; // Redirect to Stripe checkout
//       } else {
//         alert("Checkout failed");
//       }
//     } catch (err) {
//       console.error("Stripe Checkout Error:", err);
//       alert("Something went wrong during checkout");
//     }
//     setPlacingOrder(false);
//   };

//   if (!session?.user)
//     return <p className="p-10 text-center">Please login to checkout.</p>;
//   if (loading) return <p className="p-10 text-center">Loading...</p>;
//   if (!items.length)
//     return <p className="p-10 text-center">No items to checkout.</p>;

//   const grandTotal = items.reduce(
//     (acc, item) => acc + item.product?.salePrice * item.quantity,
//     0
//   );

//   return (
//     <section className="py-5">
//       <h1 className="text-xl text-center font-bold mt-4">Checkout</h1>
//       <div className="flex flex-col md:flex-row gap-3">
//         {/* Address Form */}
//         <div className="flex-1 flex flex-col gap-3 border rounded-xl p-4">
//           <h1 className="text-xl font-bold">Shipping details</h1>
//           <div className="flex flex-col gap-2">
//             <input
//               type="text"
//               placeholder="Full Name"
//               value={address?.name ?? ""}
//               onChange={(e) => handleAddress("name", e.target.value)}
//               className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//             />
//             <input
//               type="tel"
//               placeholder="Mobile Number"
//               value={address?.mobile ?? ""}
//               onChange={(e) => handleAddress("mobile", e.target.value)}
//               className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//             />
//             <input
//               type="email"
//               placeholder="Email"
//               value={address?.email ?? ""}
//               readOnly
//               className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//             />
//             <input
//               type="text"
//               placeholder="Address Line 1"
//               value={address?.addressline1 ?? ""}
//               onChange={(e) => handleAddress("addressline1", e.target.value)}
//               className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//             />
//             <input
//               type="text"
//               placeholder="City"
//               value={address?.city ?? ""}
//               onChange={(e) => handleAddress("city", e.target.value)}
//               className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//             />
//           </div>
//         </div>

//         {/* Order Summary */}
//         <div className="flex-1 border rounded-xl p-4">
//           <div className="grid gap-4">
//             {items.map((item, i) => (
//               <div
//                 key={i}
//                 className="border rounded-lg p-4 flex justify-between items-center gap-4"
//               >
//                 <img
//                   src={item.product?.image}
//                   alt={item.product?.title}
//                   className="w-10 h-10 object-contain rounded"
//                 />
//                 <div className="flex-1">
//                   <h2 className="font-semibold">{item.product?.title}</h2>
//                   <p className="text-gray-500 text-sm">
//                     ${item.product?.salePrice} x {item.quantity}
//                   </p>
//                 </div>
//                 <p className="text-green-600 font-semibold">
//                   ${item.product?.salePrice * item.quantity}
//                 </p>
//               </div>
//             ))}
//           </div>

//           <div className="flex justify-between items-center mt-5 border-t pt-4">
//             <h2 className="text-xl font-bold">Total:</h2>
//             <p className="text-2xl font-bold text-green-600">${grandTotal}</p>
//           </div>

//           {/* Payment & Place Order */}
//           <div className="flex flex-col gap-3 mt-4">
//             <div className="flex items-center gap-3">
//               <button
//                 onClick={() => setPaymentMode("prepaid")}
//                 className="flex items-center gap-1 text-xs"
//               >
//                 {paymentMode === "prepaid" ? (
//                   <CheckSquare2Icon className="text-blue-500" size={13} />
//                 ) : (
//                   <Square size={13} />
//                 )}
//                 Prepaid
//               </button>
//               <button
//                 onClick={() => setPaymentMode("cod")}
//                 className="flex items-center gap-1 text-xs"
//               >
//                 {paymentMode === "cod" ? (
//                   <CheckSquare2Icon className="text-blue-500" size={13} />
//                 ) : (
//                   <Square size={13} />
//                 )}
//                 Cash On Delivery
//               </button>
//             </div>

//             <button
//               disabled={placingOrder}
//               onClick={handleStripeCheckout}
//               className="bg-gradient-to-t from-sky-500 to-indigo-500 w-full text-white rounded px-5 py-2 hover:bg-blue-700 disabled:opacity-50"
//             >
//               {placingOrder ? "Processing..." : "Pay with Stripe"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


// "use client";

// import { useEffect, useState } from "react";
// import { useSession } from "next-auth/react";
// import { CheckSquare2Icon, Square } from "lucide-react";
// import { useRouter, useSearchParams } from "next/navigation";
// import toast from "react-hot-toast";
// import confetti from "canvas-confetti";

// export default function CheckoutPage() {
//   const { data: session } = useSession();
//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [placingOrder, setPlacingOrder] = useState(false);
//   const [paymentMode, setPaymentMode] = useState("prepaid");
//   const [address, setAddress] = useState({});
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const type = searchParams.get("type"); // cart | buynow
//   const productId = searchParams.get("productId");

//   const handleAddress = (key, value) => {
//     setAddress({ ...address, [key]: value });
//   };

//   // Fetch cart OR single product depending on type
//   useEffect(() => {
//     if (!session?.user) return;

//     if (type === "cart") {
//       fetchCart();
//     } else if (type === "buynow" && productId) {
//       fetchSingleProduct(productId);
//     }

//     // prefill email
//     setAddress((prev) => ({
//       ...prev,
//       email: session?.user?.email,
//     }));
//   }, [session, type, productId]);

//   // const fetchCart = async () => {
//   //   const res = await fetch("/api/cart");
//   //   const data = await res.json();
//   //   setItems(data);
//   //   setLoading(false);
//   // };

//   const fetchCart = async () => {
//   try {
//     const res = await fetch("/api/cart");
//     if (!res.ok) throw new Error("Failed to fetch cart");

//     const data = await res.json(); // parse only if OK
//     setItems(data);
//   } catch (err) {
//     console.error("Cart fetch error:", err);
//     setItems([]); // fallback to empty cart
//   } finally {
//     setLoading(false);
//   }
// };   


//   // const fetchSingleProduct = async (id) => {
//   //   const res = await fetch(`/api/products/${id}`);
//   //   const product = await res.json();
//   //   setItems([{ product, quantity: 1 }]); // wrap like cart item
//   //   setLoading(false);
//   // };

//   const fetchSingleProduct = async (id) => {
//   try {
//     const res = await fetch(`/api/products/${id}`);
//     if (!res.ok) throw new Error("Failed to fetch product");

//     const product = await res.json();
//     setItems([{ product, quantity: 1 }]);
//   } catch (err) {
//     console.error("Product fetch error:", err);
//     setItems([]);
//   } finally {
//     setLoading(false);
//   }
// };


//   // const handlePlaceOrder = async () => {
//   //   // ✅ Validate all fields before placing order
//   //   const requiredFields = [
//   //     "name",
//   //     "mobile",
//   //     "email",
//   //     "addressline1",
//   //     "addressline2",
//   //     "city",
//   //     "state",
//   //     "postcode",
//   //   ];
//   //   for (let field of requiredFields) {
//   //     if (!address[field] || address[field].trim() === "") {
//   //       toast.error(`Please fill in ${field.replace(/^\w/, (c) => c.toUpperCase())}`);
//   //       return;
//   //     }
//   //   }

//   //   setPlacingOrder(true);
//   // try {
//   //   const res = await fetch("/api/checkout", {
//   //     method: "POST",
//   //     headers: { "Content-Type": "application/json" },
//   //     body: JSON.stringify({ address, paymentMode, items, type }),
//   //   });

//   //   const data = await res.json();

//   //   if (!res.ok) {
//   //     toast.error(data.error || "Failed to place order");
//   //     setPlacingOrder(false);
//   //     return;
//   //   }

//   //   const orderId = data.orderId;

//   //   if (paymentMode === "prepaid") {
//   //     // create stripe session
//   //     const stripeRes = await fetch("/api/create-stripe-session", {
//   //       method: "POST",
//   //       headers: { "Content-Type": "application/json" },
//   //       body: JSON.stringify({ items, orderId }),
//   //     });

//   //     const stripeData = await stripeRes.json();
//   //     if (stripeRes.ok) {
//   //       window.location.href = stripeData.url; // redirect to Stripe checkout
//   //     } else {
//   //       toast.error("Failed to initialize Stripe payment");
//   //     }
//   //   } else {
//   //     toast.success("Order placed successfully!");
//   //     router.push("/account");
//   //   }
//   // } catch (err) {
//   //   console.error("Checkout error:", err);
//   //   toast.error("Something went wrong");
//   // }
//   // setPlacingOrder(false);
//   // };

// const handlePlaceOrder = async () => {
//   setPlacingOrder(true);
//   try {
//     const res = await fetch("/api/checkout", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ address, paymentMode, items, type }),
//     });

//     let data;
//     try {
//       data = await res.json(); // wrap in try/catch
//     } catch (err) {
//       const text = await res.text();
//       console.error("Invalid JSON response from /api/checkout:", text);
//       toast.error("Server returned invalid response");
//       setPlacingOrder(false);
//       return;
//     }

//     if (!res.ok) {
//       toast.error(data.error || "Failed to place order");
//       setPlacingOrder(false);
//       return;
//     }

//     const orderId = data.orderId;
//     console.log("Order ID:", orderId);

//     toast.success("Order placed successfully!");
//     router.push("/account");

//   } catch (err) {
//     console.error("Checkout error:", err);
//     toast.error("Something went wrong");
//   } finally {
//     setPlacingOrder(false);
//   }
// };



//   if (!session?.user)
//     return <p className="p-10 text-center">Please login to checkout.</p>;
//   if (loading) return <p className="p-10 text-center">Loading...</p>;
//   if (!items.length)
//     return <p className="p-10 text-center">No items to checkout.</p>;

//   const grandTotal = items.reduce(
//     (acc, item) => acc + item.product?.salePrice * item.quantity,
//     0
//   );

//   return (
//     <section className="py-5">
//       <h1 className="text-xl text-center font-bold mt-4">Checkout</h1>
//       <div className="flex flex-col md:flex-row gap-3">
//         {/* Address Form */}
//         <div className="flex-1 flex flex-col gap-3 border rounded-xl p-4">
//           <h1 className="text-xl font-bold">Shipping details</h1>
//           <div className="flex flex-col gap-2">
//             <input
//               type="text"
//               placeholder="Full Name"
//               value={address?.name ?? ""}
//               onChange={(e) => handleAddress("name", e.target.value)}
//               className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//             />
//             <input
//               type="tel"
//               placeholder="Mobile Number"
//               value={address?.mobile ?? ""}
//               onChange={(e) => handleAddress("mobile", e.target.value)}
//               className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//             />
//             <input
//               type="email"
//               placeholder="Email"
//               value={address?.email ?? ""}
//               readOnly
//               className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//             />
//             <input
//               type="text"
//               placeholder="Address Line 1"
//               value={address?.addressline1 ?? ""}
//               onChange={(e) => handleAddress("addressline1", e.target.value)}
//               className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//             />
//             {/* ✅ New fields */}
//             <input
//               type="text"
//               placeholder="Address Line 2"
//               value={address?.addressline2 ?? ""}
//               onChange={(e) => handleAddress("addressline2", e.target.value)}
//               className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//             />
//             <input
//               type="text"
//               placeholder="City"
//               value={address?.city ?? ""}
//               onChange={(e) => handleAddress("city", e.target.value)}
//               className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//             />
//             <input
//               type="text"
//               placeholder="State"
//               value={address?.state ?? ""}
//               onChange={(e) => handleAddress("state", e.target.value)}
//               className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//             />
//             <input
//               type="text"
//               placeholder="Postcode / Zip Code"
//               value={address?.postcode ?? ""}
//               onChange={(e) => handleAddress("postcode", e.target.value)}
//               className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//             />
//           </div>
//         </div>

//         {/* Order Summary */}
//         <div className="flex-1 border rounded-xl p-4">
//           <div className="grid gap-4">
//             {items.map((item, i) => (
//               <div
//                 key={i}
//                 className="border rounded-lg p-4 flex justify-between items-center gap-4"
//               >
//                 <img
//                   src={item.product?.image}
//                   alt={item.product?.title}
//                   className="w-10 h-10 object-contain rounded"
//                 />
//                 <div className="flex-1">
//                   <h2 className="font-semibold">{item.product?.title}</h2>
//                   <p className="text-gray-500 text-sm">
//                     ${item.product?.salePrice} x {item.quantity}
//                   </p>
//                 </div>
//                 <p className="text-green-600 font-semibold">
//                   ${item.product?.salePrice * item.quantity}
//                 </p>
//               </div>
//             ))}
//           </div>

//           <div className="flex justify-between items-center mt-5 border-t pt-4">
//             <h2 className="text-xl font-bold">Total:</h2>
//             <p className="text-2xl font-bold text-green-600">${grandTotal}</p>
//           </div>

//           {/* Payment & Place Order */}
//           <div className="flex flex-col gap-3 mt-4">
//             <div className="flex items-center gap-3">
//               <button
//                 onClick={() => setPaymentMode("prepaid")}
//                 className="flex items-center gap-1 text-xs"
//               >
//                 {paymentMode === "prepaid" ? (
//                   <CheckSquare2Icon className="text-blue-500" size={13} />
//                 ) : (
//                   <Square size={13} />
//                 )}
//                 Prepaid
//               </button>
//               <button
//                 onClick={() => setPaymentMode("cod")}
//                 className="flex items-center gap-1 text-xs"
//               >
//                 {paymentMode === "cod" ? (
//                   <CheckSquare2Icon className="text-blue-500" size={13} />
//                 ) : (
//                   <Square size={13} />
//                 )}
//                 Cash On Delivery
//               </button>
//             </div>

//             <button
//               disabled={placingOrder}
//               onClick={handlePlaceOrder}
//               className="bg-gradient-to-t from-sky-500 to-indigo-500 w-full text-white rounded px-5 py-2 hover:bg-blue-700 disabled:opacity-50"
//             >
//               {placingOrder ? "Placing Order..." : "Place Order"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { CheckSquare2Icon, Square } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import confetti from "canvas-confetti";

export default function CheckoutPage() {
  const { data: session } = useSession();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [paymentMode, setPaymentMode] = useState("prepaid");
  const [address, setAddress] = useState({});
  const router = useRouter();
  const searchParams = useSearchParams();

  const type = searchParams.get("type"); // "cart" | "buynow"
  const productId = searchParams.get("productId");

  const handleAddress = (key, value) => {
    setAddress({ ...address, [key]: value });
  };

  // Fetch cart OR single product depending on type
  useEffect(() => {
    if (!session?.user) return;

    if (type === "cart") {
      fetchCart();
    } else if (type === "buynow" && productId) {
      fetchSingleProduct(productId);
    }

    // prefill email
    setAddress((prev) => ({
      ...prev,
      email: session?.user?.email,
    }));
  }, [session, type, productId]);

  const fetchCart = async () => {
    try {
      const res = await fetch("/api/cart");
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.error("Failed to fetch cart:", err);
      toast.error("Failed to fetch cart");
    } finally {
      setLoading(false);
    }
  };

  const fetchSingleProduct = async (id) => {
    try {
      const res = await fetch(`/api/products/${id}`);
      const product = await res.json();
      setItems([{ product, quantity: 1 }]);
    } catch (err) {
      console.error("Failed to fetch product:", err);
      toast.error("Failed to fetch product");
    } finally {
      setLoading(false);
    }
  };

  const handlePlaceOrder = async () => {
    // Validate required fields
    const requiredFields = [
      "name",
      "mobile",
      "email",
      "addressline1",
      "addressline2",
      "city",
      "state",
      "postcode",
    ];
    for (let field of requiredFields) {
      if (!address[field] || address[field].trim() === "") {
        toast.error(
          `Please fill in ${field.charAt(0).toUpperCase() + field.slice(1)}`
        );
        return;
      }
    }

    setPlacingOrder(true);

    try {
      // 1️⃣ Place order API call
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address, paymentMode, items, type }),
      });

      // Read response safely
      const text = await res.text();
      const data = text ? JSON.parse(text) : {};

      if (!res.ok) {
        toast.error(data.error || "Failed to place order");
        setPlacingOrder(false);
        return;
      }

      const orderId = data.orderId;

      // 2️⃣ Handle payment
      const stripeRes = await fetch("/api/create-stripe-session", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ items, orderId }),
});

const stripeText = await stripeRes.text();
const stripeData = stripeText ? JSON.parse(stripeText) : {};

if (!stripeRes.ok) {
  toast.error(stripeData.error || "Failed to initialize Stripe payment");
  setPlacingOrder(false);
  return;
}

if (stripeData.url) {
  window.location.href = stripeData.url;
}

    } catch (err) {
      console.error("Checkout error:", err);
      toast.error("Something went wrong");
    } finally {
      setPlacingOrder(false);
    }
  };

  if (!session?.user)
    return <p className="p-10 text-center">Please login to checkout.</p>;
  if (loading) return <p className="p-10 text-center">Loading...</p>;
  if (!items.length)
    return <p className="p-10 text-center">No items to checkout.</p>;

  const grandTotal = items.reduce(
    (acc, item) => acc + item.product?.salePrice * item.quantity,
    0
  );

  return (
    <section className="py-5">
      <h1 className="text-xl text-center font-bold mt-4">Checkout</h1>
      <div className="flex flex-col md:flex-row gap-3">
        {/* Address Form */}
        <div className="flex-1 flex flex-col gap-3 border rounded-xl p-4">
          <h1 className="text-xl font-bold">Shipping details</h1>
          <div className="flex flex-col gap-2">
            <input
              type="text"
              placeholder="Full Name"
              value={address?.name ?? ""}
              onChange={(e) => handleAddress("name", e.target.value)}
              className="border px-4 py-2 rounded-lg w-full focus:outline-none"
            />
            <input
              type="tel"
              placeholder="Mobile Number"
              value={address?.mobile ?? ""}
              onChange={(e) => handleAddress("mobile", e.target.value)}
              className="border px-4 py-2 rounded-lg w-full focus:outline-none"
            />
            <input
              type="email"
              placeholder="Email"
              value={address?.email ?? ""}
              readOnly
              className="border px-4 py-2 rounded-lg w-full focus:outline-none"
            />
            <input
              type="text"
              placeholder="Address Line 1"
              value={address?.addressline1 ?? ""}
              onChange={(e) => handleAddress("addressline1", e.target.value)}
              className="border px-4 py-2 rounded-lg w-full focus:outline-none"
            />
            <input
              type="text"
              placeholder="Address Line 2"
              value={address?.addressline2 ?? ""}
              onChange={(e) => handleAddress("addressline2", e.target.value)}
              className="border px-4 py-2 rounded-lg w-full focus:outline-none"
            />
            <input
              type="text"
              placeholder="City"
              value={address?.city ?? ""}
              onChange={(e) => handleAddress("city", e.target.value)}
              className="border px-4 py-2 rounded-lg w-full focus:outline-none"
            />
            <input
              type="text"
              placeholder="State"
              value={address?.state ?? ""}
              onChange={(e) => handleAddress("state", e.target.value)}
              className="border px-4 py-2 rounded-lg w-full focus:outline-none"
            />
            <input
              type="text"
              placeholder="Postcode / Zip Code"
              value={address?.postcode ?? ""}
              onChange={(e) => handleAddress("postcode", e.target.value)}
              className="border px-4 py-2 rounded-lg w-full focus:outline-none"
            />
          </div>
        </div>

        {/* Order Summary */}
        <div className="flex-1 border rounded-xl p-4">
          <div className="grid gap-4">
            {items.map((item, i) => (
              <div
                key={i}
                className="border rounded-lg p-4 flex justify-between items-center gap-4"
              >
                <img
                  src={item.product?.image}
                  alt={item.product?.title}
                  className="w-10 h-10 object-contain rounded"
                />
                <div className="flex-1">
                  <h2 className="font-semibold">{item.product?.title}</h2>
                  <p className="text-gray-500 text-sm">
                    ${item.product?.salePrice} x {item.quantity}
                  </p>
                </div>
                <p className="text-green-600 font-semibold">
                  ${item.product?.salePrice * item.quantity}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center mt-5 border-t pt-4">
            <h2 className="text-xl font-bold">Total:</h2>
            <p className="text-2xl font-bold text-green-600">${grandTotal}</p>
          </div>

          {/* Payment & Place Order */}
          <div className="flex flex-col gap-3 mt-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPaymentMode("prepaid")}
                className="flex items-center gap-1 text-xs"
              >
                {paymentMode === "prepaid" ? (
                  <CheckSquare2Icon className="text-blue-500" size={13} />
                ) : (
                  <Square size={13} />
                )}
                Prepaid
              </button>
              <button
                onClick={() => setPaymentMode("cod")}
                className="flex items-center gap-1 text-xs"
              >
                {paymentMode === "cod" ? (
                  <CheckSquare2Icon className="text-blue-500" size={13} />
                ) : (
                  <Square size={13} />
                )}
                Cash On Delivery
              </button>
            </div>

            <button
              disabled={placingOrder}
              onClick={handlePlaceOrder}
              className="bg-gradient-to-t from-sky-500 to-indigo-500 w-full text-white rounded px-5 py-2 hover:bg-blue-700 disabled:opacity-50"
            >
              {placingOrder ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
