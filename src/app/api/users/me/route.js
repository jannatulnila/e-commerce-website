
import { authOptions } from "@/lib/authOptions";
import dbConnect, { collectionNameObj } from "@/lib/mongodb";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

 const collection = await dbConnect(collectionNameObj.usersCollection);

  const user = await collection.findOne({ email: session.user.email });

  return NextResponse.json({ favorites: user?.favorites || [] });
}

// import dbConnect, { collectionNameObj } from "@/lib/mongodb";
// import { authOptions } from "@/lib/authOptions";
// import { getServerSession } from "next-auth";
// import { NextResponse } from "next/server";

// export async function GET() {
//   const session = await getServerSession(authOptions);
//   if (!session) {
//     return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//   }

//   // Await dbConnect because it returns a Promise
//   const collection = await dbConnect(collectionNameObj.usersCollection);

//   const user = await collection.findOne({ email: session.user.email });

//   return NextResponse.json({ favorites: user?.favorites || [] });
// }
