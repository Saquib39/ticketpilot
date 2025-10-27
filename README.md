# 🤖 AI Ticket Management System

An **AI-assisted ticketing platform** built with **Next.js, Node.js, Express.js, and MongoDB**, designed to help users report technical issues and get automated insights powered by **Gemini AI**.  
It features **role-based access** for Admins, Moderators, and Users, ensuring secure and efficient task handling.

---

## 🚀 Features

### 🧑‍💻 User
- Create support tickets with title & description.  
- Instantly receive **AI-generated summaries, priorities, and helpful notes**.  
- Track the status of submitted tickets (`Todo → In Progress → Resolved`).

### 🧑‍🏫 Moderator
- View and manage tickets assigned to their **skill set**.  
- Use **AI-suggested helpful notes** to resolve issues faster.  
- Update ticket statuses and communicate progress.

### 🧑‍💼 Admin
- Access **all tickets** in the system.  
- Manage users — update roles (`user`, `moderator`, `admin`) and skills.  
- Monitor AI triage and performance metrics.

---

## 🧠 AI-Powered Workflow

The system uses **Gemini AI** integrated with **Inngest** to automate ticket triage:
1. User submits a new ticket.
2. Event triggers the **AI Agent** (`AIticketassistant`).
3. Gemini analyzes title and description to generate:
   - ✅ Issue Summary  
   - 🚦 Priority (Low / Medium / High)  
   - 💡 Helpful Technical Notes  
   - 🧩 Related Skills

---

## 🧩 Tech Stack

| Layer | Technology |
|-------|-------------|
| Frontend | Next.js 15, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose ORM) |
| Authentication | JWT (with Secure Cookies) |
| Event Handling | Inngest |
| AI Model | Gemini 2.5 Flash |

---

## 🛠️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/<your-username>/ai-ticketing-system.git
cd ai-ticketing-system
```
---

### 2️⃣ Install Dependencies
```bash
npm install
```

---
3️⃣ Configure Environment Variables

Create a .env file in the root directory and add the following:
```bash
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
INNGEST_API_KEY=your_inngest_key
GEMINI_API_KEY=your_gemini_key

```
---
🧪 Future Enhancements

🧠 AI-powered ticket similarity & duplicate detection

📊 Advanced analytics dashboard for Admins

🔔 Real-time notifications (WebSocket or Pusher)

🤝 Slack/Discord integration for faster communication

🧩 Improved moderator assignment logic based on expertise

---

🧰 Key Functionalities

- Secure JWT-based authentication stored in HTTP-only cookies

- Automated AI triage workflow using Gemini + Inngest

- Role-based access ensuring controlled visibility of tickets

- Fully modular backend architecture for scalability

- API-first design for easy integration with external tools

---

💻 Example Flow

*1* - User submits a ticket via the frontend.

*2* - Inngest triggers AIticketassistant in the backend.

*3* - Gemini AI analyzes the content and provides:

- Issue summary

- Priority level

- Related skills

- Helpful notes for moderators

*4* -The ticket gets assigned automatically to the right moderator.

*5* -Admins can view system-wide insights and user activities.

---

💬 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to fork this repository and open a pull request.