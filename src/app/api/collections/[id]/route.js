import { NextResponse } from "next/server";
import dbConnect, { collectionNameObj } from "@/lib/mongodb";
import { ObjectId } from "mongodb";



export async function PATCH(request, { params }) {
  try {
    const { id } = params;
    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid or missing ID." }, { status: 400 });
    }

    const body = await request.json();
    console.log("PATCH body:", body);

    const { title, subTitle, imageBase64 , products} = body;

    if (!title || !subTitle || !products) {
      return NextResponse.json({ error: "Title, subTitle and Products are required." }, { status: 400 });
    }

    const collection = await dbConnect(collectionNameObj.collectiosCollection);

    const updateFields = { title, subTitle, products };
    if (imageBase64) updateFields.image = imageBase64;

    const result = await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: updateFields }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "collection not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, modifiedCount: result.modifiedCount });
  } catch (error) {
    console.error("PATCH /api/collections/[id] failed:", error);
    return NextResponse.json({ error: "Failed to update collection.", details: error.message }, { status: 500 });
  }
}


export async function DELETE(_, { params }) {
  try {
    const id = params.id;

    if (!id) {
      return NextResponse.json({ error: "ID is required." }, { status: 400 });
    }

    const collection = await dbConnect(collectionNameObj.collectiosCollection);
    const result = await collection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "collection not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/collection/[id] failed:", error);
    return NextResponse.json({ error: "Failed to delete collection." }, { status: 500 });
  }
}





function isValidObjectId(id) {
  return ObjectId.isValid(id) && String(new ObjectId(id)) === id;
}

export async function GET(req, { params }) {
  const { id } = await params;

  
  if (!isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid ID format" }, { status: 400 });
  }

  try {
    const collectionDB = await dbConnect(collectionNameObj.collectiosCollection);
    const productDB = await dbConnect(collectionNameObj.productsCollection);

    const collection = await collectionDB.findOne({ _id: new ObjectId(id) });

    if (!collection) {
      return NextResponse.json({ error: "Collection not found" }, { status: 404 });
    }

    const productIds = (collection.products || []).map(
      (productId) => new ObjectId(productId)
    );

    const productDetails = await productDB
      .find({ _id: { $in: productIds } })
      .toArray();

    return NextResponse.json(
      { ...collection, productDetails },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching collection with products:", error);
    return NextResponse.json(
      { error: "Failed to fetch collection with products" },
      { status: 500 }
    );
  }
}

