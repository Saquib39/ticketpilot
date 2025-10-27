import Ticket from "@/models/Ticket";
import User from "@/models/User";
import { sendMail } from "@/utils/mailer.js";
import { inngest } from "../client";
import analyzeTicket from "@/utils/ai.js";
export const onTicketCreate = inngest.createFunction(
  { id: "ticket-created", retries: 2 },
  { event: "ticket-created" },
  async ({ event, step }) => {
    try {
      const { ticketId } = event.data;
      const ticket = await step.run("get-ticket-details", async () => {
        const ticketObject = await Ticket.findById(ticketId);
        if (!ticketObject) {
          throw new Error("Ticket not found");
        }
        return ticketObject;
      });

      await step.run("update-ticket-status", async () => {
        await Ticket.findByIdAndUpdate(ticketId, { status: "TODO" });
      });

      const aiResponse = await analyzeTicket(ticket);

      const relatedSkills = await step.run("find-related-skills", async () => {
        let skills = [];
        if (aiResponse) {
          await Ticket.findByIdAndUpdate(
            ticketId, // ✅ FIXED here
            {
              priority: !["Low", "Medium", "High"].includes(aiResponse.priority)
                ? "Medium"
                : aiResponse.priority,
              helpfulNotes: aiResponse.helpfulNotes,
              status: "IN_PROGRESS",
              relatedSkills: aiResponse.relatedSkills,
            },
            { new: true }
          );
          skills = aiResponse.relatedSkills; 
        }
        return skills;
      });

      const moderater = await step.run("assign-moderater", async () => {
        let user = await User.findOne({
          role: "moderator",
          skills: { $regex: relatedSkills.join("|"), $options: "i" },
        });

        if (!user) {
          user = await User.findOne({ role: "admin" });
        }
        await Ticket.findByIdAndUpdate(ticketId, { assignedTo: user._id });
        return user;
      });

      // commented the send mail part for moderater assignment for now

      // await step.run("send-notification-email", async () => {
      //   if (moderater) {
      //     const finalTicket = await Ticket.findById(ticket._id);
      //     await sendMail(
      //       moderater.email,
      //       `New Ticket Assigned: ${finalTicket.title}`,
      //       `You have been assigned a new ticket.\n\nTitle: ${finalTicket.title}\nDescription: ${finalTicket.description}\nPriority: ${finalTicket.priority}\n\nPlease review it at your earliest convenience.`
      //     );
      //   }
      // });
      return { success: true };
    } catch (error) {
      console.error("Error in onTicketCreate function:", error);
      throw error;
    }
  }
);
