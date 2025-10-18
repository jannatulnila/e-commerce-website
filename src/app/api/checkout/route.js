// import { NextResponse } from "next/server";
// import { getToken } from "next-auth/jwt";
// import dbConnect, { collectionNameObj } from "@/lib/mongodb";

// export async function POST(req) {
//   const token = await getToken({ req });
//   if (!token?.email) {
//     return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//   }

  
//   try {
//     const cartCollection = await dbConnect(collectionNameObj.cartCollection);
//     const productCollection = await dbConnect(collectionNameObj.productsCollection);
//     const ordersCollection = await dbConnect(collectionNameObj.ordersCollection);

//     // Get all cart items for the user
//     const cartItems = await cartCollection.find({ userEmail: token.email }).toArray();
//     console.log(cartItems);
//     if (cartItems.length === 0) {
//       return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
//     }

//     // Fetch detailed product info
//     const detailedCartItems = await Promise.all(
//       cartItems.map(async (item) => {
//         const product = await productCollection.findOne({ _id: item.productId });
//         return {
//           productId: item.productId,
//           title: product.title,
//           price: product.salePrice,
//           quantity: item.quantity,
//         };
//       })
//     );

//     // Calculate total
//     const totalAmount = detailedCartItems.reduce(
//       (acc, item) => acc + item.price * item.quantity,
//       0
//     );

//     // Create order
//     const order = {
//       userEmail: token.email,
//       items: detailedCartItems,
//       totalAmount,
//       status: "pending", // or "paid" if integrated with payment
//       createdAt: new Date(),
//     };

//     const result = await ordersCollection.insertOne(order);

//     // Clear cart
//     await cartCollection.deleteMany({ userEmail: token.email });

//     // return NextResponse.json({ message: "Order placed", orderId: result.insertedId });

//     return NextResponse.json(
//   { success: true, message: "Order placed", orderId: result.insertedId },
//   { status: 201 }
// );
//   } catch (err) {
//     console.error("Checkout error:", err);
//     return NextResponse.json({ error: "Server error" }, { status: 500 });
//   }
// }


// import { NextResponse } from "next/server";
// import { getToken } from "next-auth/jwt";
// import dbConnect, { collectionNameObj } from "@/lib/mongodb";
// import { ObjectId } from "mongodb"; // ✅ add this

// export async function POST(req) {
//   const token = await getToken({ req });
//   if (!token?.email) {
//     return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//   }

//   try {
//     const body = await req.json();
//     const { type, items, address, paymentMode } = body;

//     const productCollection = await dbConnect(collectionNameObj.productsCollection);
//     const cartCollection = await dbConnect(collectionNameObj.cartCollection);
//     const ordersCollection = await dbConnect(collectionNameObj.ordersCollection);

//     let orderItems = [];

//     if (type === "cart") {
//       const cartItems = await cartCollection.find({ userEmail: token.email }).toArray();
//       if (cartItems.length === 0) {
//         return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
//       }

//       orderItems = await Promise.all(
//         cartItems.map(async (item) => {
//           const product = await productCollection.findOne({ _id: new ObjectId(item.productId) });
//           return {
//             productId: product._id.toString(),
//             title: product.title,
//             price: product.salePrice,
//             quantity: item.quantity,
//           };
//         })
//       );

//       await cartCollection.deleteMany({ userEmail: token.email });
//     }

//     if (type === "buynow") {
//       if (!items || items.length === 0) {
//         return NextResponse.json({ error: "No product selected" }, { status: 400 });
//       }

//       orderItems = await Promise.all(
//         items.map(async (item) => {
//           const productId = item.product._id || item.productId;
//           const product = await productCollection.findOne({ _id: new ObjectId(productId) });
//           return {
//             productId: product._id.toString(),
//             title: product.title,
//             price: product.salePrice,
//             quantity: item.quantity || 1,
//           };
//         })
//       );
//     }

//     const totalAmount = orderItems.reduce(
//       (acc, item) => acc + item.price * item.quantity,
//       0
//     );

//     const order = {
//       userEmail: token.email,
//       items: orderItems,
//       address,
//       paymentMode,
//       totalAmount,
//       status: "pending",
//       createdAt: new Date(),
//     };

//     const result = await ordersCollection.insertOne(order);

//     return NextResponse.json(
//       { success: true, message: "Order placed", orderId: result.insertedId },
//       { status: 201 }
//     );
//   } catch (err) {
//     console.error("Checkout error:", err); // ✅ check the console for exact error
//     return NextResponse.json({ error: "Server error" }, { status: 500 });
//   }
// }

import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import dbConnect, { collectionNameObj } from "@/lib/mongodb";
import { ObjectId } from "mongodb";

// POST /api/checkout
export async function POST(req) {
  try {
    // ✅ Get user token from next-auth
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if (!token?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { type, items, address, paymentMode } = body;

    // ✅ Connect collections
    const productCollection = await dbConnect(collectionNameObj.productsCollection);
    const cartCollection = await dbConnect(collectionNameObj.cartCollection);
    const ordersCollection = await dbConnect(collectionNameObj.ordersCollection);

    let orderItems = [];

    // Process cart checkout
    if (type === "cart") {
      const cartItems = await cartCollection.find({ userEmail: token.email }).toArray();
      if (!cartItems.length) {
        return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
      }

      orderItems = await Promise.all(
        cartItems.map(async (item) => {
          const product = await productCollection.findOne({ _id: new ObjectId(item.productId) });
          return {
            productId: product._id.toString(),
            title: product.title,
            price: product.salePrice,
            quantity: item.quantity,
          };
        })
      );

      // Clear user cart
      await cartCollection.deleteMany({ userEmail: token.email });
    }

    // Process buynow
    if (type === "buynow") {
      if (!items || items.length === 0) {
        return NextResponse.json({ error: "No product selected" }, { status: 400 });
      }

      orderItems = await Promise.all(
        items.map(async (item) => {
          const productId = item.product._id || item.productId;
          const product = await productCollection.findOne({ _id: new ObjectId(productId) });
          return {
            productId: product._id.toString(),
            title: product.title,
            price: product.salePrice,
            quantity: item.quantity || 1,
          };
        })
      );
    }

    const totalAmount = orderItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );

    const order = {
      userEmail: token.email,
      items: orderItems,
      address,
      paymentMode,
      totalAmount,
      status: "pending",
      createdAt: new Date(),
    };

    const result = await ordersCollection.insertOne(order);

    return NextResponse.json(
      { success: true, message: "Order placed", orderId: result.insertedId },
      { status: 201 }
    );
  } catch (err) {
    console.error("Checkout API error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
