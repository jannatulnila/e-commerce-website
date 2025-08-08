import { NextResponse } from "next/server";
import dbConnect, { collectionNameObj } from "@/lib/mongodb"; // Adjust the path

export async function POST(req) {
  try {
    const body = await req.json(); // ✅ Expect JSON body

    const {
      title,
      shortDescription,
      description,
      categoryId,
      brandId,
      stock,
      price,
      salePrice,
      image,         // featureImage as URL
      images,  
      isFeatured       // array of URLs
    } = body;

    const collection =await dbConnect(collectionNameObj.productsCollection);
    const result = await collection.insertOne({
      title,
      shortDescription,
      description,
      categoryId,
      brandId,
      stock: parseInt(stock),
      price: parseFloat(price),
      salePrice: parseFloat(salePrice),
      image,
      images,
      isFeatured,
      createdAt: new Date()
    });

    return NextResponse.json({
      message: "Product created and saved to DB",
      insertedId: result.insertedId,
    });
  } catch (err) {
    console.error("POST /api/products error:", err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}




export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const categoryId = searchParams.get("categoryId");

    const collection = await dbConnect(collectionNameObj.productsCollection);

    let query = {};
    if (categoryId) {
      query.categoryId = categoryId;
    }

    const products = await collection.find(query).sort({ createdAt: -1 }).toArray();

    return NextResponse.json(products);
  } catch (err) {
    console.error("GET /api/products error:", err);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

