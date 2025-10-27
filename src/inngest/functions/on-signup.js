import { inngest } from "../client.js";
import User from "@/models/User";
import connectDB from "@/lib/db";
import { sendMail } from "@/utils/mailer.js";
import { NonRetriableError } from "inngest";

export const onUserSignup = inngest.createFunction(
  { id: "on-userSignup", retries: 2 },
  { event: "on-userSignup" },
  async ({ event, step }) => {
    try {
      const { email } = event.data;

      await step.run("connect-to-db", async () => {
        await connectDB();
      });

      const user = await step.run("get-user", async () => {
        const userObject = await User.findOne({ email });
        if (!userObject) {
          throw new NonRetriableError("User not found");
        }
        return userObject;
      });

      // await step.run("send-welcome-email", async () => {
      //   const subject = "Welcome to TicketPilot!";
      //   const message = `Hello ${user.email}, welcome to TicketPilot. We're glad to have you on board!`;
      //   await sendMail(user.email, subject, message);
      // });

      return { success: true };
    } catch (error) {
      console.error("Error in on-userSignup function:", error);
      return { success: false, error: error.message };
    }
  }
);
