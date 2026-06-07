import dbConnect from "@/utils/db";
import Otp from "@/models/Otp";
import User from "@/models/User";

export async function POST(req) {
  const { email, otp } = await req.json();
  if (!email || !otp) return new Response(JSON.stringify({ error: "Missing email or otp" }), { status: 400 });

  await dbConnect();
  const record = await Otp.findOne({ email });
  if (!record || record.otp !== otp) {
    return new Response(JSON.stringify({ error: "Invalid OTP" }), { status: 400 });
  }
  if (record.expiresAt < new Date()) {
    return new Response(JSON.stringify({ error: "OTP expired" }), { status: 400 });
  }
  await Otp.deleteOne({ email });

  // Check if user exists
  let user = await User.findOne({ email });
  if (!user) {
    // Create a new user with just the email
    user = await User.create({ email });
  }

  // Return user data (at least email)
  return new Response(JSON.stringify({ success: true, user: { email: user.email } }), { status: 200 });
}
