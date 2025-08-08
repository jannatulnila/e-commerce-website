// /pages/api/users/admins.js (or route.ts in app directory)

import dbConnect, { collectionNameObj } from "@/lib/mongodb";
import { NextResponse } from "next/server";



export async function GET() {
  try {
    const db = await dbConnect(collectionNameObj.usersCollection);
    const admins = await db.find({ role: "admin" }).toArray();

    return NextResponse.json({ admins });
  } catch (error) {
    return NextResponse.json({ error: "Failed to load admins" }, { status: 500 });
  }
}
