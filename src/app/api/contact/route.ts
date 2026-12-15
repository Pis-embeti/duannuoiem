import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const subject = body.subject?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { ok: false, message: "All fields are required." },
        { status: 400 }
      );
    }

    const pool = getPool();
    if (!pool) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "DATABASE_URL is not configured yet. Connect PostgreSQL to store submissions.",
        },
        { status: 503 }
      );
    }

    const result = await pool.query(
      `INSERT INTO contact_messages (name, email, subject, message)
       VALUES ($1, $2, $3, $4)
       RETURNING id, created_at`,
      [name, email, subject, message]
    );

    return NextResponse.json(
      {
        ok: true,
        message: "Message sent and saved to PostgreSQL.",
        record: result.rows[0],
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact POST error:", error);
    return NextResponse.json(
      { ok: false, message: "Database error while saving message." },
      { status: 500 }
    );
  }
}
