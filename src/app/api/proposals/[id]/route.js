import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/utils/db";
import Proposal from "@/models/Proposal";

export async function GET(req, { params }) {
  await dbConnect();
  const { id } = await params;
  const proposal = await Proposal.findById(id).populate("creatorId", "name email profilePic");
  if (!proposal) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(proposal);
}

export async function PATCH(req, { params }) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const proposal = await Proposal.findById(id);
  if (!proposal) return NextResponse.json({ error: "Not found" }, { status: 404 });

  // In a real app, verify if user is admin of the community. For now allow updates.
  const data = await req.json();
  Object.assign(proposal, data);
  await proposal.save();
  
  return NextResponse.json(proposal);
}
