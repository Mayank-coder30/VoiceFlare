import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/utils/db";
import Community from "@/models/Community";
import nodemailer from "nodemailer";

export async function POST(req, { params }) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const { email } = await req.json();

  if (!email) return NextResponse.json({ error: "Email is required" }, { status: 400 });

  const community = await Community.findById(id);
  if (!community) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (!community.admins.includes(session.user.id)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  // Ensure community has invite code
  if (!community.inviteCode) {
    const crypto = require("crypto");
    community.inviteCode = crypto.randomBytes(6).toString("hex");
    await community.save();
  }

  const inviteLink = `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/invite/${community.inviteCode}`;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"VoiceFlare" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `You're invited to join ${community.name} on VoiceFlare!`,
      html: `
        <div style="font-family: sans-serif; max-w: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
          <h2 style="color: #4f46e5;">VoiceFlare Community Invitation</h2>
          <p>Hello!</p>
          <p>You have been invited to join the <strong>${community.name}</strong> community on VoiceFlare.</p>
          <p>Click the button below to join the community and start collaborating:</p>
          <a href="${inviteLink}" style="display: inline-block; background-color: #4f46e5; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold; margin-top: 10px;">Join Community</a>
          <p style="margin-top: 20px; font-size: 12px; color: #666;">If you don't have an account yet, you'll be prompted to log in or create one first.</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true, message: "Invitation sent!" });
  } catch (err) {
    return NextResponse.json({ error: "Failed to send email: " + err.message }, { status: 500 });
  }
}
