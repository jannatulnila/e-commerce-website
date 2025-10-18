// import Stripe from "stripe";
// import { getToken } from "next-auth/jwt";

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// export async function POST(req) {
//   const token = await getToken({ req });
//   if (!token?.email) {
//     return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
//   }

//   try {
//     const { items, orderId } = await req.json();

//     const lineItems = items.map((item) => ({
//       price_data: {
//         currency: "usd",
//         product_data: {
//           name: item.title,
//           images: [item.image || ""],
//         },
//         unit_amount: Math.round(item.price * 100), // cents
//       },
//       quantity: item.quantity,
//     }));

//     const session = await stripe.checkout.sessions.create({
//       payment_method_types: ["card"],
//       line_items: lineItems,
//       mode: "payment",
//       success_url: `${process.env.NEXTAUTH_URL}/account?payment=success&orderId=${orderId}`,
//       cancel_url: `${process.env.NEXTAUTH_URL}/checkout?payment=cancel`,
//     });

//     return new Response(JSON.stringify({ url: session.url }), { status: 200 });
//   } catch (err) {
//     console.error("Stripe session error:", err);
//     return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
//   }
// }

import Stripe from "stripe";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(req) {
  try {
    const body = await req.json();
    const { items, orderId } = body;

    if (!items || items.length === 0 || !orderId) {
      return NextResponse.json(
        { error: "Invalid request: items or orderId missing" },
        { status: 400 }
      );
    }

    const line_items = items.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.product?.title || item.title,
          images: [item.product?.image || ""],
        },
        unit_amount: Math.round((item.product?.salePrice || item.price) * 100),
      },
      quantity: item.quantity || 1,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/payment-success?orderId=${orderId}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe session error:", err);
    return NextResponse.json(
      { error: "Failed to create Stripe session" },
      { status: 500 }
    );
  }
}
