import  connectDB  from "@/lib/db";
import  User  from "@/models/User";
import { getUserFromCookie } from "@/lib/auth";

export async function GET() {
  await connectDB();
  const payload = await getUserFromCookie();
  if (!payload) return new Response("Unauthorized", { status: 401 });
  const user = await User.findById(payload.id).select("-password");
  return Response.json({ user });
}
