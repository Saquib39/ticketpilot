'use client';

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: "", description: "" });

  // Fetch tickets from backend
  const fetchTickets = async () => {
    try {
      const res = await fetch("/api/tickets/getTickets", {
        credentials: "include",
      });
      const data = await res.json();
      setTickets(data.tickets || []);
    } catch (error) {
      console.error("Error fetching tickets:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/tickets/createTicket", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
        credentials: "include", 
      });

      const data = await res.json();
      if (res.ok) {
        setForm({ title: "", description: "" });
        fetchTickets(); // reload tickets
      } else {
        console.error("Error creating ticket:", data.error);
      }
    } catch (error) {
      console.error("Error creating ticket:", error);
      alert("Error creating ticket. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Tickets</h1>

      <form onSubmit={handleSubmit} className="mb-6">
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={form.title}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
            required
          />
        </div>

        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          Create Ticket
        </button>
      </form>

      {loading ? (
        <p>Loading tickets...</p>
      ) : (
        <>
          {tickets.length > 0 ? (
            <ul>
              {tickets.map((ticket) => (
                <li key={ticket._id} className="border-b border-gray-300 py-2">
                  <Link href={`/tickets/${ticket._id}`} className="text-blue-500 hover:underline">
                    {ticket.title} - {ticket.status}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>No tickets found.</p>
          )}
        </>
      )}
    </div>
  );
}
