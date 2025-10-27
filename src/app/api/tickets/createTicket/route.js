import { inngest } from "@/inngest/client";
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Ticket from "@/models/Ticket";
import { getUserFromCookie } from "@/lib/auth";

export async function POST(req) {
  try {
    await connectDB();
    console.log("✅ DB connected");

    const user = await getUserFromCookie();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, description } = await req.json();
    if (!title || !description) {
      return NextResponse.json(
        { error: "Title and description are required" },
        { status: 400 }
      );
    }

    const newTicket = await Ticket.create({
      title,
      description,
      createdBy: user.id,
    });

    // ✅ Fire Inngest event safely
    await inngest.send({
      name: "ticket-created",
      data: {
        ticketId: newTicket._id.toString(),
        title: newTicket.title,
        description: newTicket.description,
        createdBy: user.id,
      },
    });


    return NextResponse.json(
      { message: "Ticket created successfully", ticket: newTicket },
      { status: 201 }
    );
  } catch (error) {
    console.error("🔥 Ticket creation error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
