import dbConnect, { collectionNameObj } from "../../../lib/mongodb";
import bcrypt from "bcrypt";

export async function loginUser({ email, password }) {
  const usersCollection = await dbConnect(collectionNameObj.usersCollection);
  const user = await usersCollection.findOne({ email });

  if (!user) return null;

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return null;

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    image:user.image,
    role: user.role,
  };
}
