"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  // 🔹 Fetch logged-in user on mount
  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await fetch("/api/auth/me", {
          method: "GET",
          credentials: "include", // send cookies
        });
        const data = await res.json();
        console.log(data);
        if (res.ok && data.user) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error("Error fetching user:", err);
        setUser(null);
      }
    }
    fetchUser();
  }, []);

  // 🔹 Logout
  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      setUser(null);
      router.push("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  }

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
      {/* Logo */}
      <div
        onClick={() => router.push("/")}
        className="text-2xl font-bold cursor-pointer hover:text-green-400 transition-colors"
      >
        TicketPilot
      </div>

      {/* Links */}
      <div className="space-x-4 flex items-center">
        {!user && (
          <>
            <button
              onClick={() => router.push("/login")}
              className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg transition-colors"
            >
              Login
            </button>
            <button
              onClick={() => router.push("/signup")}
              className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition-colors"
            >
              Signup
            </button>
          </>
        )}

        {user && (
          <>
            <span className="text-gray-300 mr-3">
              Hello, <span className="font-semibold text-white">{user.email}</span>
            </span>

            {user.role === "admin" && (
              <button
                onClick={() => router.push("/admin")}
                className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-lg transition-colors"
              >
                Admin Panel
              </button>
            )}

            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition-colors"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
