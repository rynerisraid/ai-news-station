import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { NewsletterService } from "@/lib/services/newsletter.service"

const subscribeSchema = z.object({
  email: z.string().email(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = subscribeSchema.parse(body)

    const result = await NewsletterService.subscribe(email)

    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error("Failed to subscribe:", error)
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid email address", details: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: "Failed to subscribe" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const email = searchParams.get("email")

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 })
    }

    await NewsletterService.unsubscribe(email)

    return NextResponse.json({ message: "Unsubscribed successfully" })
  } catch (error) {
    console.error("Failed to unsubscribe:", error)
    if (error.message === 'Subscription not found') {
      return NextResponse.json({ error: "Subscription not found" }, { status: 404 })
    }
    return NextResponse.json({ error: "Failed to unsubscribe" }, { status: 500 })
  }
}
