import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import { NextResponse } from "next/server"

const ALLOWED_EVENTS = new Set(["page_view", "bid_view"])

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const event = typeof body?.event === "string" ? body.event : ""
    const visitorId = typeof body?.visitorId === "string" ? body.visitorId.slice(0, 80) : ""
    const path = typeof body?.path === "string" ? body.path.slice(0, 500) : null

    if (!ALLOWED_EVENTS.has(event) || !visitorId) {
      return NextResponse.json({ error: "Invalid event" }, { status: 400 })
    }

    const session = await auth()
    await prisma.usageEvent.create({
      data: {
        event,
        visitorId,
        path,
        userId: session?.user?.id ?? null,
      },
    })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("Usage event error:", error)
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
