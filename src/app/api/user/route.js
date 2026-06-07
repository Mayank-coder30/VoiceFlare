import { NextResponse } from "next/server";
import dbConnect from "@/utils/db";
import User from "@/models/User";

// GET: Get user profile by email (from session)
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");
  if (!email) return NextResponse.json({ error: "Email required" }, { status: 400 });
  await dbConnect();
  const user = await User.findOne({ email });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
  return NextResponse.json(user);
}

// PATCH: Update user profile (except email)
export async function PATCH(req) {
  const body = await req.json();
  const { email, ...update } = body;
  if (!email) return NextResponse.json({ error: "Email required" }, { status: 400 });
  await dbConnect();
  // Prevent changing email
  delete update.email;
  // If username is being updated, check uniqueness
  if (update.username) {
    const exists = await User.findOne({ username: update.username, email: { $ne: email } });
    if (exists) return NextResponse.json({ error: "Username already taken" }, { status: 409 });
  }
  const user = await User.findOneAndUpdate({ email }, update, { new: true });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
  return NextResponse.json(user);
}
