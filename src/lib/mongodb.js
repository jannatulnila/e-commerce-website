import { MongoClient, ServerApiVersion } from "mongodb"

export const collectionNameObj = {
    usersCollection :"user",
    productsCollection: "products",
    categoriesCollection: "categories",
    brandsCollection: "brands",
    collectiosCollection: "collections",
    adminsCollection: "admins",
    cartCollection: "carts",
}

export default function dbConnect(collectionName) {
    const uri = process.env.MONGODB_URI
    const client = new MongoClient(uri, {
        serverApi: {
            version: ServerApiVersion.v1,
            strict: true,
            deprecationErrors: true,
        }
    });
    return client.db(process.env.DB_NAME).collection(collectionName)
}


// lib/mongodb.js
// import { MongoClient, ServerApiVersion } from "mongodb";

// const uri = process.env.MONGODB_URI;
// const dbName = process.env.DB_NAME;

// if (!uri) throw new Error("Please add your Mongo URI to NEXT_PUBLIC_MONGODB_URI");
// if (!dbName) throw new Error("Please add your DB_NAME environment variable");

// const options = {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   },
// };

// let client;
// let clientPromise;

// if (process.env.NODE_ENV === "development") {
//   // In development, use a global variable to preserve the client between hot reloads
//   if (!global._mongoClientPromise) {
//     client = new MongoClient(uri, options);
//     global._mongoClientPromise = client.connect();
//   }
//   clientPromise = global._mongoClientPromise;
// } else {
//   // In production, create a new client for better performance/scalability
//   client = new MongoClient(uri, options);
//   clientPromise = client.connect();
// }

// export const collectionNameObj = {
//   usersCollection: "user",
//   productsCollection: "products",
//   categoriesCollection: "categories",
//   brandsCollection: "brands",
//   collectiosCollection: "collections",
//   adminsCollection: "admins",
//   cartCollection: "carts",
// };

// /**
//  * Get MongoDB collection
//  * @param {string} collectionName
//  * @returns {Promise<Collection>}
//  */
// export async function dbConnect(collectionName) {
//   const client = await clientPromise;  // wait for client connection
//   return client.db(dbName).collection(collectionName);
// }
