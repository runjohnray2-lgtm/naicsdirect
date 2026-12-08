import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { nichesForSyncGroup, syncBidNiches, SYNC_GROUPS } from "@/lib/sync-bids"

export const maxDuration = 300
export const dynamic = "force-dynamic"

function isAdmin(email: string | null | undefined) {
  if (!email) return false
  const configured = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map(value => value.trim().toLowerCase())
    .filter(Boolean)
  return new Set([...configured, "agent@radiantz.com", "ray@radiantz.com", "sales@radiantz.com"]).has(email.toLowerCase())
}

export async function GET(req: Request) {
  const session = await auth()
  if (!isAdmin(session?.user?.email)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const url = new URL(req.url)
  const group = url.searchParams.get("group") || ""
  const niches = nichesForSyncGroup(group)
  if (!niches) {
    return NextResponse.json({ error: "Specify a valid sync group", groups: Object.keys(SYNC_GROUPS) }, { status: 400 })
  }
  const days = Number(url.searchParams.get("days") || "7")
  const lookbackDays = Number.isFinite(days) ? Math.min(Math.max(Math.trunc(days), 1), 120) : 7
  const apiKey = process.env.SAM_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: "SAM_API_KEY not configured" }, { status: 503 })
  }
  const result = await syncBidNiches(niches, apiKey, lookbackDays)
  return NextResponse.json({ group, lookbackDays, ...result }, { status: result.success ? 200 : 502 })
}
