import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/utils/db";
import Comment from "@/models/Comment";

export async function GET(req, { params }) {
  await dbConnect();
  const { id } = await params;
  const comments = await Comment.find({ proposalId: id }).populate("userId", "name email profilePic").sort({ createdAt: 1 });
  return NextResponse.json(comments);
}

export async function POST(req, { params }) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const { content } = await req.json();

  if (!content) return NextResponse.json({ error: "Content is required" }, { status: 400 });

  try {
    const comment = await Comment.create({
      proposalId: id,
      userId: session.user.id,
      content,
    });
    return NextResponse.json(comment);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
