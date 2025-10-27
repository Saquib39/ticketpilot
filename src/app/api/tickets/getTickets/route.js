import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/db";
import Ticket from "@/models/Ticket";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function GET(req) {
  await connectDB();

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth")?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    let tickets = [];

    if (user.role === "admin") {
      tickets = await Ticket.find()
        .populate("assignedTo", ["_id", "email"])
        .sort({ createdAt: -1 });
    } else if (user.role === "moderator") {
      tickets = await Ticket.find({
        $or: [{ assignedTo: user._id }, { createdBy: user._id }],
      })
        .populate("assignedTo", ["_id", "email"])
        .sort({ createdAt: -1 });
    } else {
      tickets = await Ticket.find({ createdBy: user._id })
        .select("title description status createdAt")
        .sort({ createdAt: -1 });
    }

    return NextResponse.json({ tickets }, { status: 200 });
  } catch (error) {
    console.error("Get tickets error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
