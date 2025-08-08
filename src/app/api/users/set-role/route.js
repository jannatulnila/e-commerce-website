import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import dbConnect, { collectionNameObj } from "@/lib/mongodb";
import { authOptions } from "@/lib/authOptions";

export async function PATCH(request) {
  try {
    const session = await getServerSession(authOptions);
    const body = await request.json();
    const { email, newRole } = body;

    if (!email || !newRole) {
      return NextResponse.json({ error: "Email and role required" }, { status: 400 });
    }

    const collection = await dbConnect(collectionNameObj.usersCollection);

    
    const existingAdmin = await collection.findOne({ role: "admin" });

    
    if (existingAdmin && (!session || session.user.role !== "admin")) {
      return NextResponse.json({ error: "Only admins can update roles" }, { status: 403 });
    }

    // ✅ Allow role update
    const result = await collection.updateOne(
      { email },
      { $set: { role: newRole } }
    );

    if (result.modifiedCount > 0) {
      return NextResponse.json({ message: "Role updated successfully" });
    } else {
      return NextResponse.json({ error: "No user updated" }, { status: 404 });
    }
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
