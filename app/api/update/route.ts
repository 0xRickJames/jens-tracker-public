import { NextResponse } from "next/server"

export async function PUT() {
  return NextResponse.json(
    { message: "Updates are disabled on this public copy." },
    { status: 403 }
  )
}
