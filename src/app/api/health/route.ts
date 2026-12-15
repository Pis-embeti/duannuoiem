import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";

export async function GET() {
  const pool = getPool();
  if (!pool) {
    return NextResponse.json(
      {
        ok: false,
        database: "unconfigured",
        message: "DATABASE_URL is not set.",
      },
      { status: 200 }
    );
  }

  try {
    const result = await pool.query("SELECT NOW() AS server_time");
    return NextResponse.json({
      ok: true,
      database: "postgresql",
      serverTime: result.rows[0]?.server_time ?? null,
    });
  } catch (error) {
    console.error("Health check error:", error);
    return NextResponse.json(
      {
        ok: false,
        database: "error",
        message: "Unable to reach PostgreSQL.",
      },
      { status: 500 }
    );
  }
}
