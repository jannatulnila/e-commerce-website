import { NextResponse } from "next/server";

import { ObjectId } from "mongodb";
import { collectionNameObj, dbConnect } from "@/lib/mongodb";





export async function PATCH(request, { params }) {
  try {
    const { id } = params;
    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid or missing ID." }, { status: 400 });
    }

    const body = await request.json();
    console.log("PATCH body:", body);

    const { name, slug, imageBase64 } = body;

    if (!name || !slug) {
      return NextResponse.json({ error: "Name and slug are required." }, { status: 400 });
    }

    const collection = await dbConnect(collectionNameObj.categoriesCollection);

    const updateFields = { name, slug };
    if (imageBase64) updateFields.image = imageBase64;

    const result = await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: updateFields }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Category not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, modifiedCount: result.modifiedCount });
  } catch (error) {
    console.error("PATCH /api/categories/[id] failed:", error);
    return NextResponse.json({ error: "Failed to update category.", details: error.message }, { status: 500 });
  }
}


export async function DELETE(_, { params }) {
  try {
    const id =  params.id;

    if (!id) {
      return NextResponse.json({ error: "ID is required." }, { status: 400 });
    }

    const collection = await dbConnect(collectionNameObj.categoriesCollection);
    const result = await collection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "Category not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/categories/[id] failed:", error);
    return NextResponse.json({ error: "Failed to delete category." }, { status: 500 });
  }
}

export async function GET(req, { params }) {
  try {
    const { id } = await params;
    const collection = await dbConnect(collectionNameObj.categoriesCollection);
    const category = await collection.findOne({ _id: new ObjectId(id)});

    if (!category) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    return NextResponse.json(category);
  } catch (error) {
    console.error("GET /api/categories/[id] failed:", error);
    return NextResponse.json(
      { error: "Failed to fetch category." },
      { status: 500 }
    );
  }
}