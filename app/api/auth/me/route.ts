import { type NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth/nextauth"

export async function GET(request: NextRequest) {
  try {
    // Authentication check using NextAuth
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    return NextResponse.json({ user: session.user })
  } catch (error) {
    console.error("Get user error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}