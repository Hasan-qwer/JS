import { sql } from "@vercel/postgres";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

async function ensureTable() {
  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id        SERIAL PRIMARY KEY,
      name      VARCHAR(255)        NOT NULL,
      email     VARCHAR(255) UNIQUE NOT NULL,
      hashed_password VARCHAR(255)  NOT NULL,
      created_at TIMESTAMPTZ        DEFAULT NOW()
    )
  `;
}

export async function POST(request) {
  try {
    const { name, email, password } = await request.json();

    // Validate inputs
    if (!name || name.trim().length < 2)
      return NextResponse.json({ detail: "Name must be at least 2 characters." }, { status: 422 });

    if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      return NextResponse.json({ detail: "Enter a valid email address." }, { status: 422 });

    if (!password || password.length < 8)
      return NextResponse.json({ detail: "Password must be at least 8 characters." }, { status: 422 });

    await ensureTable();

    // Duplicate email check
    const existing = await sql`SELECT id FROM users WHERE email = ${email.trim().toLowerCase()}`;
    if (existing.rows.length > 0)
      return NextResponse.json({ detail: "An account with this email already exists." }, { status: 409 });

    // Hash password and insert
    const hashed = await bcrypt.hash(password, 12);
    const result = await sql`
      INSERT INTO users (name, email, hashed_password)
      VALUES (${name.trim()}, ${email.trim().toLowerCase()}, ${hashed})
      RETURNING id, name, email
    `;

    const user = result.rows[0];
    return NextResponse.json(
      { message: "Account created successfully!", user_id: user.id, name: user.name, email: user.email },
      { status: 201 }
    );
  } catch (err) {
    console.error("Signup error:", err);
    return NextResponse.json({ detail: "Internal server error." }, { status: 500 });
  }
}
