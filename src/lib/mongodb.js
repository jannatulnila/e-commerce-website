// import { MongoClient, ServerApiVersion } from "mongodb"

// export const collectionNameObj = {
//     usersCollection :"user",
//     productsCollection: "products",
//     categoriesCollection: "categories",
//     brandsCollection: "brands",
//     collectiosCollection: "collections",
//     adminsCollection: "admins",
//     cartCollection: "carts",
// }

// export default function dbConnect(collectionName) {
//     const uri = process.env.NEXT_PUBLIC_MONGODB_URI
//     const client = new MongoClient(uri, {
//         serverApi: {
//             version: ServerApiVersion.v1,
//             strict: true,
//             deprecationErrors: true,
//         }
//     });
//     return client.db(process.env.DB_NAME).collection(collectionName)
// }


import { MongoClient, ServerApiVersion } from "mongodb";

const uri = process.env.NEXT_PUBLIC_MONGODB_URI;
const dbName = process.env.DB_NAME;

if (!uri) throw new Error("Please add your NEXT_PUBLIC_MONGODB_URI environment variable");
if (!dbName) throw new Error("Please add your DB_NAME environment variable");

const options = {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
};

let client;
let clientPromise;

if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

/**
 * Connect to MongoDB and return collection
 * @param {string} collectionName
 * @returns {Promise<Collection>}
 */
export default async function dbConnect(collectionName) {
  const client = await clientPromise;
  return client.db(dbName).collection(collectionName);
}

export const collectionNameObj = {
  usersCollection: "user",
  productsCollection: "products",
  categoriesCollection: "categories",
  brandsCollection: "brands",
  collectiosCollection: "collections",
  adminsCollection: "admins",
  cartCollection: "carts",
  ordersCollection: "orders",
};
