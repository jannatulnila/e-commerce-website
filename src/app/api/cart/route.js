import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { ObjectId } from "mongodb";
import dbConnect, { collectionNameObj } from "@/lib/mongodb";

export async function POST(req) {
  const token = await getToken({ req });
  if (!token?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { productId } = body;

    
    const cartCollection = await dbConnect(collectionNameObj.cartCollection);

    // Check if product already exists in cart
    const existing = await cartCollection.findOne({
      userEmail: token.email,
      productId: new ObjectId(productId),
    });

    if (existing) {
      return NextResponse.json({ message: "Already in cart" }, { status: 200 });
    }

    const cartItem = {
      userEmail: token.email,
      productId: new ObjectId(productId),
      quantity: 1,
      addedAt: new Date(),
    };

    await cartCollection.insertOne(cartItem);
    return NextResponse.json({ message: "Added to cart" }, { status: 200 });
  } catch (err) {
    console.error("Cart Add Error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}


// get cart api
export async function GET(req) {
  const token = await getToken({ req });
  if (!token?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
   
    const cartCollection = await dbConnect(collectionNameObj.cartCollection);
    const productCollection = await dbConnect(collectionNameObj.productsCollection);

    // Get all cart items for the user
    const cartItems = await cartCollection
      .find({ userEmail: token.email })
      .toArray();

    // Get full product info using aggregation
    const detailedCartItems = await Promise.all(
      cartItems.map(async (item) => {
        const product = await productCollection.findOne({ _id: item.productId });
        return {
          ...item,
          product,
        };
      })
    );

    return NextResponse.json(detailedCartItems, { status: 200 });
  } catch (error) {
    console.error("Error fetching cart:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// PATCH: Update quantity
export async function PATCH(req) {
  const token = await getToken({ req });
  if (!token?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { productId, quantity } = body;

    const cartCollection = await dbConnect(collectionNameObj.cartCollection);

    await cartCollection.updateOne(
      { userEmail: token.email, productId: new ObjectId(productId) },
      { $set: { quantity: quantity } }
    );

    return NextResponse.json({ message: "Cart updated" }, { status: 200 });
  } catch (error) {
    console.error("Update error:", error);
    return NextResponse.json({ error: "Failed to update cart" }, { status: 500 });
  }
}

// DELETE: Remove item from cart
export async function DELETE(req) {
  const token = await getToken({ req });
  if (!token?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { productId } = body;

    const cartCollection = await dbConnect(collectionNameObj.cartCollection);

    await cartCollection.deleteOne({
      userEmail: token.email,
      productId: new ObjectId(productId),
    });

    return NextResponse.json({ message: "Item removed from cart" }, { status: 200 });
  } catch (error) {
    console.error("Delete error:", error);
    return NextResponse.json({ error: "Failed to delete from cart" }, { status: 500 });
  }
}
