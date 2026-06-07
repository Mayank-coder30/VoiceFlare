import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/utils/db";
import Community from "@/models/Community";

export async function GET(req, { params }) {
  await dbConnect();
  // Ensure params are awaited before using
  const { id } = await params;
  const community = await Community.findById(id).populate("admins", "name email").populate("members", "name email");
  if (!community) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(community);
}

export async function PATCH(req, { params }) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const community = await Community.findById(id);
  if (!community) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (!community.admins.includes(session.user.id)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const data = await req.json();
  Object.assign(community, data);
  await community.save();
  
  return NextResponse.json(community);
}
