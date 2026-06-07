import dbConnect from "@/utils/db";
import Otp from "@/models/Otp";
import nodemailer from "nodemailer";

export async function POST(req) {
	const { email } = await req.json();
	if (!email) return new Response(JSON.stringify({ error: "Missing email" }), { status: 400 });

	await dbConnect();

	// Generate OTP
	const otp = Math.floor(100000 + Math.random() * 900000).toString();
	const expiresAt = new Date(Date.now() + 2 * 60 * 1000); // 2 minutes

	// Upsert OTP in DB
	await Otp.findOneAndUpdate(
		{ email },
		{ otp, expiresAt },
		{ upsert: true, new: true }
	);

	// Send email
	const transporter = nodemailer.createTransport({
		service: "gmail",
		auth: {
			user: process.env.EMAIL_USER,
			pass: process.env.EMAIL_PASS,
		},
	});

	const mailOptions = {
		from: process.env.EMAIL_USER,
		to: email,
		subject: "Your VoiceFlare Login OTP",
		text: `Your OTP for login is: ${otp}. It is valid for 2 minutes.`,
	};

	try {
		await transporter.sendMail(mailOptions);
		return new Response(JSON.stringify({ success: true }), { status: 200 });
	} catch (error) {
		return new Response(JSON.stringify({ error: "Failed to send OTP" }), { status: 500 });
	}
}
