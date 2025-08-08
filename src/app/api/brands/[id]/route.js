import dbConnect, { collectionNameObj } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";


export async function PATCH(request) {
  try {
    const body = await request.json();
    const { id, name,  imageBase64 } = body;
    console.log("PATCH body:", body);

    if (!id || !name ) {
      return NextResponse.json({ error: "ID name are required." }, { status: 400 });
    }

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid ID format." }, { status: 400 });
    }

    const collection = await dbConnect(collectionNameObj.brandsCollection);

    const updateFields = {
      name,
    };
    if (imageBase64) updateFields.image = imageBase64;

    const result = await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: updateFields }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "brand not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, modifiedCount: result.modifiedCount });
  } catch (error) {
    console.error("PATCH /api/brands/[id] failed:", error);
    return NextResponse.json({ error: "Failed to update brands." }, { status: 500 });
  }
}


// DELETE: Remove a category by ID

export async function DELETE(_, { params }) {
  try {
    const id = params.id;

    if (!id) {
      return NextResponse.json({ error: "ID is required." }, { status: 400 });
    }

    const collection = await dbConnect(collectionNameObj.brandsCollection);
    const result = await collection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "brands not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/brands/[id] failed:", error);
    return NextResponse.json({ error: "Failed to delete brands." }, { status: 500 });
  }
}

export async function GET(req, { params }) {
  try {
    const { id } = await params;
    const collection = await dbConnect(collectionNameObj.brandsCollection);
    const brand = await collection.findOne({ _id: new ObjectId(id) });

    if (!brand) {
      return NextResponse.json({ error: "Brand not found" }, { status: 404 });
    }

    return NextResponse.json(brand);
  } catch (error) {
    console.error("GET /api/brands/[id] failed:", error);
    return NextResponse.json(
      { error: "Failed to fetch brand." },
      { status: 500 }
    );
  }
}