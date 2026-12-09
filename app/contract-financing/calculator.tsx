"use client"

import { useState } from "react"
import { estimateFinancing } from "@/lib/contract-financing.mjs"

const fields = [
  ["value","Contract revenue ($)",100000,1000000000],
  ["cost","Fulfillment costs ($)",70000,1000000000],
  ["cash","Cash available for project ($)",0,1000000000],
  ["rate","Annual interest rate (%)",10,100],
  ["days","Days until repayment",90,3650],
  ["fees","Upfront financing fees ($)",0,1000000000],
  ["contingency","Cost contingency (%)",10,100],
] as const
type Field = typeof fields[number][0]
const initial = Object.fromEntries(fields.map(([key,,value])=>[key,String(value)])) as Record<Field,string>
const money = (n:number)=>n.toLocaleString("en-US",{style:"currency",currency:"USD"})

export default function FinancingCalculator(){
  const [values,setValues]=useState(initial)
  const valid=fields.every(([key,,,max])=>values[key].trim()!=="" && Number.isFinite(Number(values[key])) && Number(values[key])>=0 && Number(values[key])<=max)
  const result=valid?estimateFinancing({value:Number(values.value),cost:Number(values.cost),cash:Number(values.cash),rate:Number(values.rate),days:Number(values.days),fees:Number(values.fees),contingency:Number(values.contingency)}):null
  return <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-8" aria-labelledby="calculator-heading">
    <h2 id="calculator-heading" className="text-2xl font-bold">Estimate your funding gap and profit</h2>
    <p className="mt-2 text-sm text-slate-400">Illustrative scenario only. Enter your actual supplier, labor, freight and overhead costs before making decisions.</p>
    <div className="mt-6 grid gap-4 sm:grid-cols-2">{fields.map(([key,label,,max])=><label key={key} className="text-sm text-slate-200">{label}<input type="number" min={0} max={max} step={key==="days"?1:0.01} value={values[key]} onChange={e=>setValues(prev=>({...prev,[key]:e.target.value}))} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 p-3 text-white"/></label>)}</div>
    {result?<div className="mt-6 space-y-3 border-t border-slate-700 pt-5" aria-live="polite">
      {([["Contingency reserve",result.buffer],["Estimated borrowing need",result.principal],["Estimated interest",result.interest],["Total modeled project cost",result.totalCost],["Estimated loan repayment",result.repayment]] as const).map(([label,amount])=><div key={label} className="flex justify-between gap-4 text-sm"><span>{label}</span><span className="font-medium">{money(amount)}</span></div>)}
      <div className="flex flex-wrap justify-between gap-3 border-t border-slate-700 pt-4"><strong>Profit after modeled costs</strong><strong className={result.profit>=0?"text-emerald-300":"text-red-300"}>{money(result.profit)}</strong></div>
      <p className="text-sm text-slate-300">Estimated margin: {result.margin===null?"Not applicable":result.margin.toFixed(2)+"%"}</p>
    </div>:<p role="alert" className="mt-4 text-amber-300">Enter valid nonnegative values within the field limits.</p>}
    <p className="mt-5 text-xs leading-relaxed text-slate-400">Assumes costs and fees are funded upfront and the entire borrowed amount remains outstanding until repayment, using simple interest on a 365-day basis. No milestone receipts, compounding, taxes or extra lender charges are modeled. Actual borrowing availability and timing must be confirmed independently.</p>
  </section>
}
