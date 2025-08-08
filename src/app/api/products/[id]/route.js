import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import dbConnect, { collectionNameObj } from "@/lib/mongodb";

// /app/api/products/[id]/route.js (or .ts)
export async function GET(req, { params }) {
  try {
    const  {id}  = await params;

    if (!id) return NextResponse.json({ error: "Missing ID" }, { status: 400 });

    const collection = await dbConnect(collectionNameObj.productsCollection);
    const product = await collection.findOne({ _id : new ObjectId(id) });

    if (!product) return NextResponse.json({ error: "Product not found" }, { status: 404 });

    return NextResponse.json(product);
  } catch (error) {
    console.error("GET error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(req, {params} ) {
  console.log(params)
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json({ error: "Missing ID" }, { status: 400 });
    }

    const body = await req.json();

    // 🔒 Prevent updating the immutable _id field
    delete body._id;

    const collection = await dbConnect(collectionNameObj.productsCollection);
 
  
    const result = await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: {
        ...body ,
      }}
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Product updated successfully" });
  } catch (error) {
    console.error("PUT error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}


// Delete product by ID
export async function DELETE(req, { params }) {
  try {
    const{ id } = await params;

    if (!id) {
      return NextResponse.json({ error: "Missing ID" }, { status: 400 });
    }

    const collection = await dbConnect(collectionNameObj.productsCollection);
    const result = await collection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Deleted successfully" });
  } catch (error) {
    console.error("DELETE error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}