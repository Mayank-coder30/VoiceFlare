import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/utils/db";
import Community from "@/models/Community";

export async function POST(req, { params }) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const { userId } = await req.json();

  if (!userId) return NextResponse.json({ error: "User ID is required" }, { status: 400 });

  const community = await Community.findById(id);
  if (!community) return NextResponse.json({ error: "Community not found" }, { status: 404 });

  if (!community.admins.includes(session.user.id)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (community.members.includes(userId)) {
    return NextResponse.json({ error: "User is already a member" }, { status: 400 });
  }

  community.members.push(userId);
  await community.save();

  return NextResponse.json({ success: true });
}
