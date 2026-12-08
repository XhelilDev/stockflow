import { useState } from "react";
import type { Sale } from "../types/sale";
import { Link } from "react-router";

type SalesPageProps={
    sales:Sale[];
};

type SalesPeriodFilter=
|"all"
|"today"
|"last-7-days"
|"this-month"

export default function SalesPage({
  sales
}:SalesPageProps) {
  const [invoiceSearchTerm,setInvoiceSearchTerm]=useState("");
  const [selectedPeriod,setSelectedPeriod]=useState<SalesPeriodFilter>("all");

  const normalizedInvoiceSearch=invoiceSearchTerm.trim().toLowerCase();
  const now=new Date();
  const filteredSales=sales.filter((sale)=>{
     const matchesSearch=sale.invoiceNumber.toLowerCase().includes(normalizedInvoiceSearch);
     const saleDate=new Date(sale.createdAt);
     let matchesPeriod=true;
     if (selectedPeriod === "today") {
     matchesPeriod =
    saleDate.toDateString()===
    new Date().toDateString();
       }else if (selectedPeriod==="last-7-days"){
       const startOfToday=new Date(now);
       startOfToday.setHours(0,0,0,0);
      const startOfLast7Days = new Date(startOfToday);
      startOfLast7Days.setDate(startOfLast7Days.getDate() - 6);
      matchesPeriod=saleDate>=startOfLast7Days&&saleDate<=now;
       }else if(selectedPeriod==="this-month"){
        const startOfThisMonth=new Date(now.getFullYear(),now.getMonth(),1);
        matchesPeriod=saleDate>=startOfThisMonth&&saleDate<=now;
       }
      
     return matchesSearch&&matchesPeriod
  }
  )
  const filteredSalesCount=filteredSales.length;
  const filteredRevenue=filteredSales.reduce((total,item)=>{
    if(item.status==="completed"){
      return total+item.totalAmount
    }
    return total;
    },
    0);

  return (
    <div className="mt-6 border rounded-xl overflow-hidden border-slate-200 bg-white shadow-sm">
      <div className="w-full bg-slate-50  rounded-xl px-5 py-6 border border-slate-200 grid gap-4 md:grid-cols-3">
          <div className="w-full md:col-span-2">
          <label
            htmlFor="invoice-search"
            className="mb-2 block text-sm font-medium text-slate-700"
            >
          Search sales
          </label>
        <input
        id="invoice-search"
        type="text"
        placeholder="Search for invoice..."
        value={invoiceSearchTerm}
        onChange={(e)=>setInvoiceSearchTerm(e.target.value)}
         className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
        </div>
        <div className="w-full">
        <label
        htmlFor="filter-period"
        className="mb-2 block text-sm font-medium text-slate-700"
        >
          Period
        </label>
        <select id="filter-period" className="w-full rounded-lg
        border border-slate-300
        bg-white px-3 py-2
        text-sm text-slate-900
        outline-none
        focus:border-blue-500
        focus:ring-2
        focus:ring-blue-100" value={selectedPeriod} onChange={(e)=>setSelectedPeriod(e.target.value as SalesPeriodFilter)}>
          <option value="all">All time</option>
          <option value="today">Today</option>
          <option value="last-7-days">Last 7 days</option>
          <option value="this-month">This month</option>
        </select>
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className=" bg-white p-5 border border-slate-200 shadow-sm rounded shaddow-sm">
          <p className="font-medium text-sm text-slate-500">Sales found</p>
          <p className="text-slate-900 font-semibold text-2xl mt-1">{filteredSalesCount}</p>
        </div>
        <div className=" bg-white p-5 border border-slate-200 shadow-sm rounded shaddow-sm">
          <p className="text-slate-500 font-medium text-sm">Total revenue</p>
          <p className="text-slate-900 font-semibold text-2xl tabular-nums mt-1">{filteredRevenue.toFixed(2)} €</p>
        </div>
      </div>
    <div className="overflow-x-auto">
    <table className="min-w-full">
        <thead className="border-b border-slate-200 bg-slate-50 text-slate-700">
          <tr>
          <th className="text-xs font-semibold uppercase tracking-wide px-4 py-3 text-left">Invoice Number</th>
          <th className="text-xs font-semibold uppercase tracking-wide px-4 py-3 text-left">Invoice Date</th>
          <th className="text-xs font-semibold uppercase tracking-wide px-4 py-3 text-right">Total Amount</th>
          <th className="text-xs font-semibold uppercase tracking-wide px-4 py-3 text-right">Number of Items</th>
          <th className="text-xs font-semibold uppercase tracking-wide px-4 py-3 text-right">Status</th>
          </tr>
        </thead> 
        <tbody className="divide-y divide-slate-200">
        {
         sales.length===0?
         (
          <tr>
            <td colSpan={5} className="px-4 py-6 text-center text-slate-500">There are no sales to show.
          </td>
          </tr>
         ):filteredSales.length===0
         ?(<tr><td colSpan={5} className="px-4 py-6 text-center text-slate-500">No invoices match your search.</td></tr>)
         :(
        filteredSales.map((sale)=>(
        <tr key={sale.id} className="hover:bg-slate-50 transition-colors">
        <td className="px-4 py-3">
          <Link to={`/sales/${sale.id}`}>
          {sale.invoiceNumber}
          </Link>
          </td>
        <td className="px-4 py-3 whitespace-nowrap">{new Date(sale.createdAt).toLocaleString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        })}</td>
        <td className="px-4 py-3 text-right whitespace-nowrap tabular-nums">{sale.totalAmount.toFixed(2)} €</td>
        <td className="px-4 py-3 text-right">{sale.items.length}</td>
   <td className="px-4 py-3 text-right">
      <span
        className={`inline-flex rounded-full
          px-2.5 py-1 text-xs font-medium
          ${
            sale.status === "completed"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
            {sale.status === "completed"
              ? "Completed"
              : "Cancelled"}
          </span>
        </td>
        </tr>
          ))
          )
      }
        </tbody>
   </table>
   </div>
   </div>
  );
}