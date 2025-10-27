// // src/app/api/auth/users/route.js
// import connectDB from "@/lib/db";
// import User from "@/models/User";
// import { getUserFromCookie } from "@/lib/auth";

// export async function GET() {
//   try {
//     await connectDB();

//     // 1️⃣ Get the logged-in user from cookies
//     const user = await getUserFromCookie();
//     // 2️⃣ Only admins are allowed
//     if (!user || user.role !== "admin") {
//       return new Response(
//         JSON.stringify({ error: "Unauthorized access" }),
//         { status: 403, headers: { "Content-Type": "application/json" } }
//       );
//     }

//     // 3️⃣ Fetch all users except passwords and __v
//     const users = await User.find({}, "-password -__v").lean();

//     return new Response(JSON.stringify({ users }), {
//       status: 200,
//       headers: { "Content-Type": "application/json" },
//     });
//   } catch (error) {
//     console.error("Error fetching users:", error);
//     return new Response(
//       JSON.stringify({ error: "Failed to fetch users" }),
//       { status: 500, headers: { "Content-Type": "application/json" } }
//     );
//   }
// }



// src/app/api/auth/users/route.js
import connectDB from "@/lib/db";
import User from "@/models/User";
import { getUserFromCookie } from "@/lib/auth";

export async function GET() {
  try {
    await connectDB();

    // 1️⃣ Decode the JWT to get user ID
    const payload = await getUserFromCookie();
    if (!payload) {
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        { status: 401, headers: { "Content-Type": "application/json" } }
      );
    }

    // 2️⃣ Fetch the full user from DB
    const currentUser = await User.findById(payload.id).select("-password");
    if (!currentUser || currentUser.role !== "admin") {
      return new Response(
        JSON.stringify({ error: "Forbidden: Admins only" }),
        { status: 403, headers: { "Content-Type": "application/json" } }
      );
    }

    // 3️⃣ Fetch all users
    const users = await User.find({}, "-password -__v").lean();

    return new Response(JSON.stringify({ users }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    return new Response(
      JSON.stringify({ error: "Failed to fetch users" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
