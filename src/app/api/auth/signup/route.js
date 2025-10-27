import { NextResponse } from "next/server";
import { inngest } from "@/inngest/client";
import bcrypt from "bcrypt";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { setAuthCookie } from "@/lib/auth";

export async function POST(req) {
  await connectDB();
  try {
    const { email, password, skills = [] } = await req.json();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({ email, password: hashedPassword, skills });

    // ✅ Fire Inngest event
    await inngest.send({
      name: "on-userSignup",
      data: { email },
    });

    await setAuthCookie(newUser);

    return NextResponse.json({ message: "User created successfully" , newUser: { email: newUser.email }});
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
