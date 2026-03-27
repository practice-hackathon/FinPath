import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { readUsers } from "@/lib/db";
import { signToken } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    // BUG FIX #9 — validate body
    const body = await req.json().catch(() => null);
    if (!body?.email || !body?.password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }
    const { email, password } = body;
    const users = readUsers();
    const user  = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    // Intentionally vague — don't reveal whether the email exists
    if (!user) return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });

    // BUG FIX #3 — signToken now uses 7-day expiry (see lib/auth.ts)
    const token = signToken(user.email);
    return NextResponse.json({ token, email: user.email });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
