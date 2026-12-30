import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

// Returns the signed-in admin's email, or null
export async function getAdmin() {
  const session = await getServerSession(authOptions);
  return session?.user?.role === "admin" ? session.user.email : null;
}
