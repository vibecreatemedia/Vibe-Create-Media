import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type = "project", name, email, phone, description } = body ?? {};

    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }
    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
    }
    if (!phone || typeof phone !== "string" || phone.trim().length < 6) {
      return NextResponse.json({ error: "A valid phone number is required." }, { status: 400 });
    }
    if (type === "project" && (!description || typeof description !== "string" || !description.trim())) {
      return NextResponse.json({ error: "Project description is required." }, { status: 400 });
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Submission received. Our team will reach out shortly.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
