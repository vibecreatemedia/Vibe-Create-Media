import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { NEW_OPEN_POSITIONS } from "@/data/vcm";

const ALLOWED_POSITIONS = new Set(NEW_OPEN_POSITIONS.map((p) => p.title));
const ALLOWED_EXTENSIONS = new Set([".pdf", ".doc", ".docx"]);
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);
const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Invalid form submission. Please submit using multipart/form-data." },
      { status: 400 }
    );
  }

  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const position = String(formData.get("position") ?? "").trim();
  const portfolioUrl = String(formData.get("portfolioUrl") ?? "").trim();
  const resumeEntry = formData.get("resume");

  if (!fullName || fullName.length < 2) {
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const digitCount = phone.replace(/\D/g, "").length;
  if (!phone || digitCount < 7 || digitCount > 15) {
    return NextResponse.json(
      { error: "Please enter a valid phone number (7–15 digits)." },
      { status: 400 }
    );
  }

  if (!position || !ALLOWED_POSITIONS.has(position)) {
    return NextResponse.json(
      { error: "Please select a valid open position." },
      { status: 400 }
    );
  }

  if (portfolioUrl) {
    try {
      const parsed = new URL(portfolioUrl);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        throw new Error("Invalid protocol");
      }
    } catch {
      return NextResponse.json(
        { error: "Portfolio / GitHub URL must start with http:// or https://." },
        { status: 400 }
      );
    }
  }

  if (!(resumeEntry instanceof File) || resumeEntry.size === 0) {
    return NextResponse.json(
      { error: "Please upload your resume (PDF, DOC, or DOCX, max 5 MB)." },
      { status: 400 }
    );
  }

  const ext = path.extname(resumeEntry.name).toLowerCase();
  const mimeAllowed = !resumeEntry.type || ALLOWED_MIME_TYPES.has(resumeEntry.type);
  if (!ALLOWED_EXTENSIONS.has(ext) || !mimeAllowed) {
    return NextResponse.json(
      { error: "Unsupported resume format. Please upload a PDF, DOC, or DOCX file." },
      { status: 400 }
    );
  }

  if (resumeEntry.size > MAX_RESUME_SIZE_BYTES) {
    return NextResponse.json(
      { error: "Resume file is too large. Maximum allowed size is 5 MB." },
      { status: 400 }
    );
  }

  const applicationId = `VCM-${randomUUID().slice(0, 8).toUpperCase()}`;
  const storageRoot = path.join(process.cwd(), "data", "applications");
  const safeBaseName = path
    .basename(resumeEntry.name, ext)
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 48);
  const storedResumeFile = `${applicationId}-${safeBaseName || "resume"}${ext}`;
  const storedMetaFile = `${applicationId}.json`;

  try {
    await mkdir(storageRoot, { recursive: true });

    const buffer = Buffer.from(await resumeEntry.arrayBuffer());
    await writeFile(path.join(storageRoot, storedResumeFile), buffer);

    const record = {
      applicationId,
      fullName,
      email,
      phone,
      position,
      portfolioUrl: portfolioUrl || null,
      resumeOriginalName: resumeEntry.name,
      resumeStoredFile: storedResumeFile,
      resumeSizeBytes: resumeEntry.size,
      resumeMimeType: resumeEntry.type || "application/octet-stream",
      submittedAt: new Date().toISOString(),
    };

    await writeFile(
      path.join(storageRoot, storedMetaFile),
      JSON.stringify(record, null, 2),
      "utf8"
    );

    return NextResponse.json(
      {
        ok: true,
        applicationId,
        position,
        message: "Application and resume saved successfully.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "Unable to save your application on the server right now. Please email your resume to growth@vibecreatemedia.com.",
      },
      { status: 500 }
    );
  }
}
