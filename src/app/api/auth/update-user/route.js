import connectDB from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";
import { getUserFromCookie } from "@/lib/auth";

export async function PUT(req) {
  await connectDB();

  const payload = await getUserFromCookie();
  if (!payload) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (payload.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const { userId, role, skills } = await req.json();

    const user = await User.findById(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const validRoles = ["user", "moderator", "admin"];
    if (role && !validRoles.includes(role)) {
      return NextResponse.json({ error: "Invalid role" }, { status: 400 });
    }

    if (role) user.role = role;
    if (skills && Array.isArray(skills)) user.skills = skills;

    await user.save();

    return NextResponse.json({ message: "User updated successfully" });
  } catch (error) {
    console.error("Update user error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
