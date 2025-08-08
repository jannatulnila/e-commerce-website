import dbConnect, { collectionNameObj } from "@/lib/mongodb";
import { NextResponse } from "next/server";




export async function GET() {
  try {
    const collection = await dbConnect(collectionNameObj.categoriesCollection);
    const result = await collection.find().toArray();

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("GET /api/categories failed:", error);
    return NextResponse.json(
      { error: "Failed to fetch categories." },
      { status: 500 }
    );
  }
}



export async function POST(request) {
  try {
    const body = await request.json();
    const { name, slug, image } = body; // changed here

    if (!name || !slug || !image) {  // changed here
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const collection = await dbConnect(collectionNameObj.categoriesCollection);

    // Check duplicate slug
    const exists = await collection.findOne({ slug });
    if (exists) {
      return NextResponse.json(
        { error: "Slug already exists." },
        { status: 409 }
      );
    }

    const category = {
      name,
      slug,
      image,   // changed here
      createdAt: new Date(),
    };

    const result = await collection.insertOne(category);
    return NextResponse.json({ success: true, insertedId: result.insertedId });
  } catch (error) {
    console.error("POST /api/categories failed:", error);
    return NextResponse.json(
      { error: "Failed to create category." },
      { status: 500 }
    );
  }
}


