import type { Metadata } from "next"
import Link from "next/link"
import FinancingCalculator from "./calculator"

export const metadata: Metadata = {
  title: "Government Contract Financing Calculator",
  description: "Estimate government contract working capital, borrowing costs and project profit. Explore SBA contract financing and federal payment mechanisms.",
  alternates: { canonical: "https://naicsdirect.com/contract-financing" },
  openGraph: { title: "Government Contract Financing Calculator", description: "Estimate funding needs and contract profit before bidding.", url: "https://naicsdirect.com/contract-financing" },
  twitter: { card:"summary", title:"Government Contract Financing Calculator", description:"Estimate borrowing needs and project profit before bidding." },
}

const options = [
  ["SBA Contract CAPLines","May finance costs allocable to specific contracts. Ask a participating lender about eligibility and underwriting.","https://www.sba.gov/sba-lenders/"],
  ["SBA Working Capital Pilot","Transaction-based or asset-based working capital through participating lenders. Approval and terms depend on lender and program requirements.","https://www.sba.gov/loans/7a-loans/"],
  ["Government contract financing payments","Progress or performance-based payments may be available if authorized by the contract. Verify the applicable payment clauses before relying on them.","https://www.acquisition.gov/far/part-32"],
  ["Assignment of Claims","Certain qualifying federal payment claims may be assigned to a financing institution, subject to applicable requirements.","https://www.acquisition.gov/far/subpart-32.8"],
] as const

export default function ContractFinancingPage(){
  return <main className="mx-auto max-w-5xl px-5 py-12 text-slate-100 sm:px-8">
    <nav aria-label="Tools navigation" className="mb-10 flex flex-wrap gap-5 text-sm text-indigo-300"><Link href="/">NAICS Direct</Link><Link href="/dashboard">Browse opportunities</Link><Link href="/blog">Guides</Link><Link href="/pricing">Plans</Link></nav>
    <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Can you afford to fulfill a government contract?</h1>
    <p className="mb-8 mt-5 max-w-3xl text-lg text-slate-300">A larger opportunity may be feasible with working capital or eligible contract financing. Estimate the funding gap, interest and margin before committing to a bid. Free to explore, no account or payment required for this calculator.</p>
    <FinancingCalculator/>
    <section className="mt-12"><h2 className="text-2xl font-bold">Financing options to investigate</h2><div className="mt-5 grid gap-4 sm:grid-cols-2">{options.map(([name,description,url])=><article key={name} className="rounded-xl border border-slate-800 bg-slate-900 p-5"><h3 className="font-semibold">{name}</h3><p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p><a href={url} className="mt-3 inline-block text-sm text-indigo-300 underline">Official program information</a></article>)}</div></section>
    <section className="mt-10 space-y-3 text-slate-300"><h2 className="text-2xl font-bold text-white">Before you bid</h2><ul className="list-disc space-y-2 pl-6"><li>Confirm award, eligibility, supplier capacity, delivery dates, and payment clauses.</li><li>Obtain written lender terms and test a delayed-payment and cost-overrun scenario.</li><li>Confirm how financing fees, collateral, guarantees and repayment affect cash flow.</li><li>Do not assume an award guarantees a loan or advance payment.</li></ul><p className="text-sm">This calculator is educational, not a loan application, offer of credit or financial advice. NAICS Direct does not arrange financing through this page.</p></section>
    <section className="mt-10 rounded-xl border border-indigo-500/30 bg-indigo-950/30 p-6"><h2 className="text-xl font-semibold">From opportunity to organized quote</h2><p className="mt-2 text-slate-300">NAICS Direct brings bid discovery, award research, sourcing, cost estimates and quote preparation together. Review the official notice and amendments before submitting any bid.</p><Link className="mt-4 inline-block rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white" href="/dashboard">Explore federal opportunities</Link></section>
  </main>
}
