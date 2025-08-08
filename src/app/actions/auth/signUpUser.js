"use server";


import bcrypt from 'bcrypt';


export const signUpUser = async (payload) => {
  const usersCollection = await dbConnect(collectionNameObj.usersCollection);


  const { name, email, password, image } = payload;
  if (!email || !password) return { success: false, message: "Email and password required" };

  const existingUser = await usersCollection.findOne({ email });
  if (existingUser) return { success: false, message: "User already exists" };

  const hashedPassword = await bcrypt.hash(password, 10);

  const result = await usersCollection.insertOne({
    name,
    email,
    password: hashedPassword,
    image,
    createdAt: new Date(),
    role:"user",
  });
  return {
    success: true,
    _id: result.insertedId.toString(),
  };
};




