import dbConnect, { collectionNameObj } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { getToken } from "next-auth/jwt";

export async function PATCH(req, { params }) {
  const token = await getToken({ req });
  if (!token?.email) return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });

  const { id } = params;

  try {
    const ordersCollection = await dbConnect(collectionNameObj.ordersCollection);

    await ordersCollection.updateOne(
      { _id: new ObjectId(id), userEmail: token.email },
      { $set: { status: "paid", paidAt: new Date() } }
    );

    return new Response(JSON.stringify({ success: true }));
  } catch (err) {
    console.error("Update order payment status error:", err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
  }
}
