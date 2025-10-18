import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

import dbConnect, { collectionNameObj } from "@/lib/mongodb";
import { authOptions } from "@/lib/authOptions";
import { ObjectId } from "mongodb";

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { productId } = await req.json();
  const collection = await dbConnect(collectionNameObj.usersCollection);

  await collection.updateOne(
    { email: session.user.email },
    { $addToSet: { favorites: productId } } // avoids duplicates
  );

  return NextResponse.json({ success: true });
}

export async function DELETE(req) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { productId } = await req.json();
    const collection = await dbConnect(collectionNameObj.usersCollection);

  await collection.updateOne(
    { email: session.user.email },
    { $pull: { favorites: productId } }
  );

  return NextResponse.json({ success: true });
}

export async function GET(req) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // ✅ Await the db connection so you get the actual collection
    const usersCollection = await dbConnect(collectionNameObj.usersCollection);
    const productsCollection = await dbConnect(collectionNameObj.productsCollection);

    const user = await usersCollection.findOne({ email: session.user.email });

    if (!user?.favorites || user.favorites.length === 0) {
      return NextResponse.json([]);
    }

    const favoriteIds = user.favorites
      .filter(id => ObjectId.isValid(id))
      .map(id => new ObjectId(id));

    const favoriteProducts = await productsCollection
      .find({ _id: { $in: favoriteIds } })
      .toArray();

    const formattedFavorites = favoriteProducts.map(product => ({
      ...product,
      _id: product._id.toString(),
    }));

    return NextResponse.json(formattedFavorites);
  } catch (error) {
    console.error("Error fetching favorites:", error);
    return NextResponse.json({ error: "Error fetching favorites" }, { status: 500 });
  }
}








