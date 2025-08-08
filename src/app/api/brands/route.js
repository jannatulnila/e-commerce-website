import dbConnect, { collectionNameObj } from "@/lib/mongodb";
import { NextResponse } from "next/server";


export async function GET() {
  try {
    const collection = await dbConnect(collectionNameObj.brandsCollection);
    const brands = await collection.find({}).toArray();

    return NextResponse.json(brands, { status: 200 });
  } catch (error) {
    console.error("GET /api/brands failed:", error);
    return NextResponse.json(
      { error: "Failed to fetch categories." },
      { status: 500 }
    );
  }
}


// POST create a new category
export async function POST(request) {
  try {
    const body = await request.json();
    const { name,  imageBase64 } = body;

    if (!name || !imageBase64) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    // Properly get the collection by awaiting dbConnect with collectionName
    const collection = await dbConnect(collectionNameObj.brandsCollection);

    // Check duplicate email
    const exists = await collection.findOne({ name });
    if (exists) {
      return NextResponse.json(
        { error: "Name already exists." },
        { status: 409 }
      );
    }

    const brands = {
      name,
      image: imageBase64,
      createdAt: new Date(),
    };

    const result = await collection.insertOne(brands);
    return NextResponse.json({ success: true, insertedId: result.insertedId });
  } catch (error) {
    console.error("POST /api/brands failed:", error);
    return NextResponse.json(
      { error: "Failed to create brands." },
      { status: 500 }
    );
  }
}


