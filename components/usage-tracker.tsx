"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"

const KEY = "naicsdirect_visitor_id"

function visitorId() {
  let value = window.localStorage.getItem(KEY)
  if (!value) {
    value = typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `v_${Date.now()}_${Math.random().toString(36).slice(2)}`
    window.localStorage.setItem(KEY, value)
  }
  return value
}

export function trackUsage(event: "page_view" | "bid_view", path: string) {
  if (typeof window === "undefined") return
  try {
    fetch("/api/usage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event, path, visitorId: visitorId() }),
      keepalive: true,
    }).catch(() => {})
  } catch {}
}

export function UsageTracker() {
  const pathname = usePathname()

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return
    trackUsage("page_view", pathname)
  }, [pathname])

  return null
}
