"use client"
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import toast from "react-hot-toast";

export default function AccountPage() {
  const searchParams = useSearchParams();
  const paymentStatus = searchParams.get("payment");

  useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const payment = params.get("payment");
  const orderId = params.get("orderId");

  if (payment === "success" && orderId) {
    fetch(`/api/orders/${orderId}/paid`, { method: "PATCH" })
      .then(() => toast.success("Payment successful! Order updated."))
      .catch((err) => console.error(err));
  }
}, []);


  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">My Account</h1>
      {/* Render orders here */}
    </div>
  );
}
