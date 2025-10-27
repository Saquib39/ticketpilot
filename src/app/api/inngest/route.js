import { serve } from "inngest/next";
import { inngest } from "@/inngest/client";
import { onUserSignup } from "@/inngest/functions/on-signup";
import { onTicketCreate } from "@/inngest/functions/on-ticket-create";

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [onUserSignup,onTicketCreate],
});
