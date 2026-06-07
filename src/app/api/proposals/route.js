import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/utils/db";
import Proposal from "@/models/Proposal";

export async function GET(req) {
  await dbConnect();
  const url = new URL(req.url);
  const communityId = url.searchParams.get("communityId");
  const stage = url.searchParams.get("stage");
  const query = {};
  if (communityId) query.communityId = communityId;
  if (stage) query.stage = stage;
  
  const proposals = await Proposal.find(query)
    .populate("creatorId", "name email profilePic")
    .populate("communityId", "name")
    .sort({ createdAt: -1 });
  return NextResponse.json(proposals);
}

export async function POST(req) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await req.json();
  try {
    const proposal = await Proposal.create({
      ...data,
      creatorId: session.user.id,
    });
    return NextResponse.json(proposal);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
