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


// export async function GET(req) {
//   const session = await getServerSession(authOptions);
//   if (!session) {
//     return new Response("Unauthorized", { status: 401 });
//   }

//   try {
//     const collection = await dbConnect(collectionNameObj.usersCollection);

//     const user = await collection.findOne({ email: session.user.email });

//     if (!user?.favorites || user.favorites.length === 0) {
//       return Response.json([]);
//     }

//     const productsCollection = await dbConnect(collectionNameObj.productsCollection);
    
//     const favoriteProducts = await productsCollection("products")
//       .find({ _id: { $in: user.favorites.map(id => new ObjectId(id)) } })
//       .toArray();

//     return Response.json(favoriteProducts);
//   } catch (error) {
//     console.error(error);
//     return new Response("Error fetching favorites", { status: 500 });
//   }
// }

export async function GET(req) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    const usersCollection = await dbConnect(collectionNameObj.usersCollection);
    const productsCollection = await dbConnect(collectionNameObj.productsCollection);

    const user = await usersCollection.findOne({ email: session.user.email });

    if (!user?.favorites || user.favorites.length === 0) {
      return Response.json([]);
    }

    const favoriteProducts = await productsCollection
      .find({ _id: { $in: user.favorites.map(id => new ObjectId(id)) } })
      .toArray();

    return Response.json(favoriteProducts);
  } catch (error) {
    console.error(error);
    return new Response("Error fetching favorites", { status: 500 });
  }
}
