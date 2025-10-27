import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function setAuthCookie(user) {
  const token = jwt.sign(
    { id: user._id, role: user.role }, // ✅ store id + role
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  const cookieStore = await cookies(); // ✅ add await here
  cookieStore.set("auth", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60, // 7 days
    path: "/",
  });
}

export async function clearAuthCookie() {
  const cookieStore = await cookies(); // ✅ correct
  cookieStore.set("auth", "", { maxAge: 0, path: "/" });
}

export async function getUserFromCookie() {
  const cookieStore = await cookies(); // ✅ correct
  const token = cookieStore.get("auth")?.value;
  if (!token) return null;

  try {
    return jwt.verify(token, process.env.JWT_SECRET); // ✅ returns { id, role }
  } catch {
    return null;
  }
}
