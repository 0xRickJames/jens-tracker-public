import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({ message: "Reminders are disabled on this public copy." })
}
