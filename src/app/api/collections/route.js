import dbConnect, { collectionNameObj } from "@/lib/mongodb";
import { NextResponse } from "next/server";


// get

export async function GET() {
  try {
    const collection = await dbConnect(collectionNameObj.collectiosCollection);
    const result = await collection.find().toArray();

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("GET /api/collections failed:", error);
    return NextResponse.json(
      { error: "Failed to fetch collections." },
      { status: 500 }
    );
  }
}


export async function POST(request) {
  try {
    const body = await request.json();
    const { title, subTitle, image, products } = body;

    if (!title || !subTitle || !image || !products || !Array.isArray(products)) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const collection = await dbConnect(collectionNameObj.collectiosCollection);

    // Optional: prevent duplicates based on subTitle or title
    const exists = await collection.findOne({ subTitle });
    if (exists) {
      return NextResponse.json(
        { error: "Collection with this subtitle already exists." },
        { status: 409 }
      );
    }

    const collectionDoc = {
      title,
      subTitle,
      image,
      products, // <-- include this
      createdAt: new Date(),
    };

    const result = await collection.insertOne(collectionDoc);

    return NextResponse.json({ success: true, insertedId: result.insertedId });
  } catch (error) {
    console.error("POST /api/collections failed:", error);
    return NextResponse.json(
      { error: "Failed to create collection." },
      { status: 500 }
    );
  }
}



