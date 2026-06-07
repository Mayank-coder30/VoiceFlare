import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/utils/db";
import Vote from "@/models/Vote";

export async function GET(req, { params }) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  try {
    const vote = await Vote.findOne({ proposalId: id, userId: session.user.id });
    return NextResponse.json(vote || { voteType: null });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function POST(req, { params }) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const { voteType } = await req.json();

  if (!["Yes", "No", "Abstain"].includes(voteType)) {
    return NextResponse.json({ error: "Invalid vote type" }, { status: 400 });
  }

  try {
    const vote = await Vote.findOneAndUpdate(
      { proposalId: id, userId: session.user.id },
      { voteType },
      { upsert: true, new: true }
    );
    return NextResponse.json(vote);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
