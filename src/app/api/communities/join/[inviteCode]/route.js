import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/utils/db";
import Community from "@/models/Community";

export async function GET(req, { params }) {
  await dbConnect();
  const { inviteCode } = await params;
  const community = await Community.findOne({ inviteCode }).select("name type description");
  if (!community) return NextResponse.json({ error: "Invalid invite code" }, { status: 404 });
  return NextResponse.json(community);
}

export async function POST(req, { params }) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { inviteCode } = await params;
  const community = await Community.findOne({ inviteCode });
  if (!community) return NextResponse.json({ error: "Invalid invite code" }, { status: 404 });

  if (community.members.includes(session.user.id)) {
    return NextResponse.json({ error: "Already a member" }, { status: 400 });
  }

  community.members.push(session.user.id);
  await community.save();

  return NextResponse.json({ success: true, communityId: community._id });
}
