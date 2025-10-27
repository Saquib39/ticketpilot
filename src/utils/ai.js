
import { createAgent, gemini } from "@inngest/agent-kit";

const analyzeTicket = async (ticket) => {
  // Create AI agent
  const supportAgent = createAgent({
    model: gemini({
      model: "gemini-2.5-flash", // Replace with a supported model
      apiKey: process.env.GEMINI_API_KEY,
    }),
    name: "AIticketassistant",
    system: `You are an expert AI assistant that processes technical support tickets. 

Your job is to:
1. Summarize the issue.
2. Estimate its priority.
3. Provide helpful notes and resource links for human moderators.
4. List relevant technical skills required.

IMPORTANT:
- Respond with *only* valid raw JSON.
- Do NOT include markdown, code fences, comments, or any extra formatting.
- The format must be a raw JSON object.
Repeat: Do not wrap your output in markdown or code fences.`,
  });

  // Prompt the AI
  const response = await supportAgent.run(`You are a ticket triage agent. Only return a strict JSON object with no extra text, headers, or markdown.

Analyze the following support ticket and provide a JSON object with:

- summary: A short 1-2 sentence summary of the issue.
- priority: One of "low", "medium", or "high".
- helpfulNotes: A detailed technical explanation that a moderator can use to solve this issue. Include useful external links or resources if possible.
- relatedSkills: An array of relevant skills required to solve the issue (e.g., ["React", "MongoDB"]).

Respond ONLY in this JSON format and do not include any other text or markdown in the answer:

{
  "summary": "Short summary of the ticket",
  "priority": "high",
  "helpfulNotes": "Here are useful tips...",
  "relatedSkills": ["React", "Node.js"]
}

---

Ticket information:

- Title: ${ticket.title}
- Description: ${ticket.description}
  `);

  const raw = response.output[0]?.content;

  if (!raw) {
    console.error("No content returned from Gemini. Using fallback values.");
    return {
      summary: "No summary provided",
      priority: "Medium",
      helpfulNotes: "No notes provided by AI",
      relatedSkills: [],
    };
  }

  try {
    const parsed = JSON.parse(raw);

    // Ensure all fields exist
    return {
      summary: parsed.summary || "No summary provided",
      priority:
        ["low", "medium", "high"].includes(parsed.priority?.toLowerCase())
          ? parsed.priority
          : "Medium",
      helpfulNotes: parsed.helpfulNotes || "No notes provided by AI",
      relatedSkills: Array.isArray(parsed.relatedSkills)
        ? parsed.relatedSkills
        : [],
    };
  } catch (error) {
    console.error("Error parsing AI response:", error);
    console.error("Raw content was:", raw);
    return {
      summary: "No summary provided",
      priority: "Medium",
      helpfulNotes: "No notes provided by AI",
      relatedSkills: [],
    };
  }
};

export default analyzeTicket;
