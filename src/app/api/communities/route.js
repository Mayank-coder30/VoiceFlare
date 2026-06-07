import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/utils/db";
import Community from "@/models/Community";

export async function GET(req) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Find communities where the user is an admin or member
  const communities = await Community.find({
    $or: [{ admins: session.user.id }, { members: session.user.id }],
  });
  return NextResponse.json(communities);
}

import crypto from "crypto";

export async function POST(req) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await req.json();
  try {
    const community = await Community.create({
      ...data,
      inviteCode: crypto.randomBytes(6).toString("hex"),
      admins: [session.user.id],
      members: [session.user.id],
    });
    return NextResponse.json(community);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
