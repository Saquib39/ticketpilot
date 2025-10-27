import { inngest } from "@/inngest/client";
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Ticket from "@/models/Ticket";
import { getUserFromCookie } from "@/lib/auth";

export async function GET(req, { params }) {
  await connectDB();

  try {
    const user = await  getUserFromCookie();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    let ticket;
    if (user.role !== "user") {
      ticket = await Ticket.findById(id).populate("assignedTo", ["_id", "email"]);
    } else {
      ticket = await Ticket.findOne({ _id: id, createdBy: user.id })
        .select("title description status createdAt");
    }

    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
    }

    return NextResponse.json({ ticket }, { status: 200 });
  } catch (error) {
    console.error("Get ticket error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
