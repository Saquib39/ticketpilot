import  connectDB  from "@/lib/db";
import  User  from "@/models/User";
import bcrypt from "bcrypt";
import { setAuthCookie } from "@/lib/auth";

export async function POST(req) {
  await connectDB();
  const { email, password } = await req.json();

  const user = await User.findOne({ email });
  if (!user)
    return new Response("Invalid email or password", { status: 400 });

  const match = await bcrypt.compare(password, user.password);
  if (!match)
    return new Response("Invalid email or password", { status: 400 });

  await setAuthCookie(user);
  return Response.json({ message: "Logged in", user: { email: user.email } });
}

