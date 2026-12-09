/** @param {{value:number,cost:number,cash:number,rate:number,days:number,fees:number,contingency:number}} input */
export function estimateFinancing(input) {
  const {value,cost,cash,rate,days,fees,contingency}=input
  if ([value,cost,cash,rate,days,fees,contingency].some(n=>!Number.isFinite(n)||n<0) || rate>100 || contingency>100 || days>3650) throw new RangeError("Enter valid nonnegative amounts, percentages and duration.")
  const round=n=>Math.round((n+Number.EPSILON)*100)/100
  const buffer=round(cost*contingency/100)
  const projectCost=round(cost+buffer)
  const principal=round(Math.max(0,projectCost+fees-cash))
  const interest=round(principal*rate/100*days/365)
  const totalCost=round(projectCost+fees+interest)
  const profit=round(value-totalCost)
  return {buffer,projectCost,principal,interest,totalCost,profit,margin:value>0?profit/value*100:null,repayment:round(principal+interest)}
}
