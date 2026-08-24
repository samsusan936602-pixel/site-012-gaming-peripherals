import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { name, email } = await req.json();
  if (!email || !name) return NextResponse.json({ error: "Name and email required" }, { status: 400 });
  return NextResponse.json({ user: { id: `user-${Date.now()}`, email, name } });
}