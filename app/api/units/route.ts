import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json([])
}

export async function PUT() {
  return NextResponse.json(
    { message: "Updates are disabled on this public copy." },
    { status: 403 }
  )
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 })
}
