"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ArrowRight, Bell, Check, FileText, LockKeyhole, Radio, Search, ShieldCheck, ShoppingCart, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { PUBLIC_NICHES, NICHE_MAP } from "@/lib/niches"
import { PLANS } from "@/lib/plans"
import { cn } from "@/lib/utils"

interface SampleBid {
  title: string
  agency: string | null
  niche: string
  postedDate: string | null
  responseDeadline: string | null
  setAside: string | null
  locked?: boolean
}

interface PublicStats {
  totalActiveBids: number
  sample: SampleBid[]
  lastSyncedAt: string | null
}

function timeAgo(iso: string | null) {
  if (!iso) return "recently"
  const diffMs = Date.now() - new Date(iso).getTime()
  const hours = Math.floor(diffMs / 3_600_000)
  if (hours < 1) return "less than an hour ago"
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}

const WORKFLOW = [
 { icon: Search, title: "Find Government Contracts", desc: "Find federal bids that match your business.", preview: "Search by industry and review agencies and deadlines." },
 { icon: FileText, title: "See Past Contract Awards", desc: "Research what the government awarded before.", preview: "Use award history to inform your pricing and bid decisions." },
 { icon: ShoppingCart, title: "Find Suppliers", desc: "Research suppliers and subcontractors.", preview: "Keep supplier contacts and sourcing notes with each bid." },
 { icon: Zap, title: "Calculate Costs & Profit", desc: "Estimate expenses and your target margin.", preview: "Account for supplier costs, freight, labor and other expenses." },
 { icon: FileText, title: "Build Quotes", desc: "Prepare quotes with your company details.", preview: "Create quote drafts with scope, price, delivery terms and validity." },
 { icon: Bell, title: "Manage Your Bids", desc: "Track your bids, next steps and deadlines.", preview: "Save opportunities, track changes and organize your work." },
]

function FeaturePreview({ title }: { title: string }) {
  const [cost, setCost] = useState(800)
  const [margin, setMargin] = useState(20)
  const total = cost + 100 + 200
  const price = total / (1 - margin / 100)
  const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" })
  const examples: Record<string, string[][]> = {
    "Find Government Contracts": [["Opportunity", "Industrial lighting supplies"], ["Agency", "Example federal agency"], ["Status", "Open for bids"], ["Deadline", "In 12 days"]],
    "See Past Contract Awards": [["Previous award", "Lighting supplies"], ["Award amount", "$12,500"], ["Award year", "2025"]],
    "Find Suppliers": [["Supplier", "Example Industrial Supply"], ["Location", "Oregon"], ["Quote status", "Requested"], ["Alternative", "Example Electrical Supply"]],
    "Build Quotes": [["QUOTE DRAFT", "Example Supply Co."], ["Scope", "Industrial lighting supplies"], ["Total quote", "$1,375.00"], ["Delivery", "30 days"], ["Valid for", "30 days"]],
    "Manage Your Bids": [["Lighting supplies", "Preparing quote"], ["Safety equipment", "Watching"], ["Next action", "Confirm supplier pricing"], ["Deadline", "In 12 days"]],
  }
  return <div className="mt-3 rounded-lg border border-slate-700 bg-slate-950 p-4 text-xs text-slate-200">
    <p className="mb-3 font-semibold uppercase tracking-wide text-indigo-300">Illustrative demo · sample data</p>
    {title === "Calculate Costs & Profit" ? <div className="space-y-3">
      <label className="block">Supplier cost ($)<input type="number" min="0" max="10000000" value={cost} onChange={e => setCost(Math.min(10000000, Math.max(0, Number(e.target.value) || 0)))} className="mt-1 w-full rounded border border-slate-600 bg-slate-900 p-2 text-white" /></label>
      <div className="flex justify-between"><span>Freight</span><span>$100.00</span></div>
      <div className="flex justify-between"><span>Labor</span><span>$200.00</span></div>
      <label className="block">Target profit margin: {margin}%<input type="range" min="0" max="80" value={margin} onChange={e => setMargin(Number(e.target.value))} className="mt-2 w-full accent-indigo-400" /></label>
      <div className="flex justify-between border-t border-slate-700 pt-2"><span>Total cost</span><span>{money(total)}</span></div>
      <div className="flex justify-between text-emerald-300"><span>Estimated profit</span><span>{money(price-total)}</span></div>
      <div className="flex justify-between text-base font-bold text-white"><span>Quote price</span><span>{money(price)}</span></div>
    </div> : <div className="divide-y divide-slate-800">{(examples[title] || []).map(([label,value]) => <div key={label} className="flex flex-wrap justify-between gap-2 py-2"><span className="text-slate-400">{label}</span><span className="font-medium text-white">{value}</span></div>)}</div>}
  </div>
}

export default function LandingPage() {
  const [stats, setStats] = useState<PublicStats | null>(null)
  const [statsFailed, setStatsFailed] = useState(false)

  useEffect(() => {
    fetch("/api/public-stats")
      .then((response) => { if (!response.ok) throw new Error("Preview unavailable"); return response.json() })
      .then(setStats)
      .catch(() => setStatsFailed(true))
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-50 border-b border-slate-800/70 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600"><Zap className="h-4 w-4" /></span>
            <span className="font-bold">NAICS Direct</span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-slate-400 md:flex">
            <a href="#workflow" className="hover:text-white">How it works</a>
            <a href="#live" className="hover:text-white">Live bids</a>
            <Link href="/pricing" className="hover:text-white">Pricing</Link>
            <Link href="/blog" className="hover:text-white">Guides</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild><Link href="/auth/signin">Log in</Link></Button>
            <Button size="sm" className="bg-indigo-600 hover:bg-indigo-500" asChild><Link href="/pricing">Start 7-Day Trial</Link></Button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-slate-800/60">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/40 via-slate-950 to-slate-950" />
          <div className="relative mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 md:py-28">
            <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
              Find contracts. Find suppliers. <span className="text-indigo-400">Build quotes.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400 sm:text-xl">
              Find, research and prepare federal bids in one workspace.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" className="bg-indigo-600 px-8 hover:bg-indigo-500" asChild>
                <Link href="/pricing">Start 7-Day Free Trial <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button size="lg" variant="outline" className="border-slate-700 bg-slate-900 text-white hover:bg-slate-800" asChild>
                <a href="#workflow">See What You Can Do</a>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
              <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-400" /> 7 days free</span>
              <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-400" /> Cancel anytime</span>
              <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-400" /> Real SAM.gov data</span>
            </div>

            <div className="mx-auto mt-10 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-full border border-slate-800 bg-slate-900/80 px-5 py-3 text-sm">
              <span className="flex items-center gap-2 font-semibold"><Radio className="h-3.5 w-3.5 animate-pulse text-emerald-400" />{stats ? stats.totalActiveBids.toLocaleString() : statsFailed ? "—" : "…"} open opportunities</span>
              <span className="text-slate-500">{PUBLIC_NICHES.length} built-in categories + custom categories</span>
              <span className="text-slate-500">synced {stats?.lastSyncedAt ? timeAgo(stats.lastSyncedAt) : "unavailable"}</span>
            </div>
          </div>
        </section>

        <section id="workflow" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold">Your government contracting toolkit</h2>
            <p className="mt-4 text-slate-400">Explore the tools before you subscribe.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WORKFLOW.map(({ icon: Icon, title, desc, preview }) => (
              <Card key={title} className="border-slate-800 bg-slate-900/70">
                <CardContent className="p-6">
                  <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/15"><Icon className="h-5 w-5 text-indigo-400" /></span>
                  <h3 className="font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{desc}</p><details className="mt-4 text-sm"><summary className="cursor-pointer font-medium text-indigo-300">See how it works</summary><p className="mt-2 leading-6 text-slate-300">{preview}</p><FeaturePreview title={title} /></details>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="live" className="border-y border-slate-800/60 bg-slate-900/30 py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold">See real federal opportunities before you sign up</h2>
              <p className="mt-3 text-slate-400">Live sample from the current SAM.gov sync.</p>
            </div>
            <div className="mt-8 overflow-hidden rounded-xl border border-slate-800 bg-slate-900 divide-y divide-slate-800">
              {stats?.sample?.length ? stats.sample.map((bid, index) => {
                const niche = NICHE_MAP[bid.niche]
                if (bid.locked) {
                  return (
                    <div key={`locked-${index}`} className="relative flex min-h-[84px] flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0 flex-1" aria-hidden="true">
                        <div className="h-4 w-2/3 max-w-xl rounded bg-slate-700/70" />
                        <div className="mt-2 h-3 w-2/5 max-w-sm rounded bg-slate-800" />
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {niche && <Badge className={cn("border text-xs", niche.colorClass, niche.borderClass, niche.bgClass)}>{niche.emoji} {niche.name}</Badge>}
                        <Link href="/pricing" className="inline-flex items-center gap-1.5 rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:border-indigo-500 hover:bg-indigo-500/10 hover:text-white">
                          <LockKeyhole className="h-3 w-3" /> Preview locked
                        </Link>
                      </div>
                    </div>
                  )
                }

                return (
                  <div key={`${bid.title}-${index}`} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="truncate font-medium text-white">{bid.title}</p>
                      <p className="mt-1 text-xs text-slate-400">{bid.agency ?? "Federal Agency"}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {niche && <Badge className={cn("border text-xs", niche.colorClass, niche.borderClass, niche.bgClass)}>{niche.emoji} {niche.name}</Badge>}
                      {bid.setAside && <Badge className="border-slate-700 bg-slate-800 text-xs text-slate-300">{bid.setAside}</Badge>}
                    </div>
                  </div>
                )
              }) : <div className="p-10 text-center text-sm text-slate-400">{statsFailed ? "Live preview is temporarily unavailable." : stats ? "No sample opportunities available right now." : "Loading live opportunities…"}</div>}
            </div>
            <div className="mt-5 rounded-lg border border-indigo-500/20 bg-indigo-500/5 px-4 py-3 text-center text-sm text-slate-300">
              <span className="font-medium text-white">More matching opportunities are available.</span> Start the 7-day trial to view full bid details, deadlines, and pursuit tools.
            </div>
            <div className="mt-6 text-center"><Button variant="outline" className="border-slate-700 bg-slate-900 text-white hover:bg-slate-800" asChild><Link href="/dashboard">Browse the live feed</Link></Button></div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Simple monthly pricing</h2>
            <p className="mt-3 text-slate-400">Every plan starts with a 7-day free trial. No annual contract.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PLANS.map((plan) => (
              <Card key={plan.id} className={cn("border bg-slate-900", "popular" in plan && plan.popular ? "border-indigo-500" : "border-slate-800")}>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                  <p className="mt-1 min-h-10 text-sm text-slate-400">{plan.description}</p>
                  <p className="mt-5"><span className="text-3xl font-bold text-white">${plan.price}</span><span className="ml-1 text-slate-300">/month</span></p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-300">
                    {plan.features.slice(0, 4).map((feature) => <li key={feature} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />{feature}</li>)}
                  </ul>
                  <Button className="mt-6 w-full bg-indigo-600 text-white hover:bg-indigo-500" asChild><Link href="/pricing">Start 7-Day Trial</Link></Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="border-t border-slate-800/60 py-16">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <ShieldCheck className="mx-auto h-9 w-9 text-indigo-400" />
            <h2 className="mt-4 text-2xl font-bold">Built for small businesses doing real government-contracting work</h2>
            <p className="mt-3 leading-7 text-slate-400">NAICS Direct helps organize the pursuit. The solicitation itself remains authoritative, and complete bid review still requires reading the full notice, links, attachments, amendments, clauses, and submission instructions.</p>
            <Button size="lg" className="mt-7 bg-indigo-600 hover:bg-indigo-500" asChild><Link href="/pricing">Try NAICS Direct for 7 Days</Link></Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-400 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2"><Zap className="h-4 w-4 text-indigo-400" /><span>NAICS Direct</span></div>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
            <Link href="/pricing" className="hover:text-white">Pricing</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
