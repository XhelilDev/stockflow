import { useState } from "react";
import type { Sale } from "../types/sale";
import { Link } from "react-router";

type SalesPageProps={
    sales:Sale[];
};

export default function SalesPage({
  sales
}:SalesPageProps) {
  const [invoiceSearchTerm,setInvoiceSearchTerm]=useState("");

  const normalizedInvoiceSearch=invoiceSearchTerm.trim().toLowerCase();

  const filteredSales=sales.filter((sale)=>{
     const matchesSearch=sale.invoiceNumber.toLowerCase().includes(normalizedInvoiceSearch)
     return matchesSearch;
  }
  
  )

  return (
    <div className="mt-6 border rounded-xl overflow-hidden border-slate-200 bg-white shadow-sm">
      <div className="w-full bg-slate-50  rounded-xl px-5 py-6 border border-slate-200">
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
         className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 md:w-1/2 max-w-md"
        />
      </div>
    <div className="overflow-x-auto">
    <table className="min-w-full">
        <thead className="border-b border-slate-200 bg-slate-50 text-slate-700">
          <tr>
          <th className="text-xs font-semibold uppercase tracking-wide px-4 py-3 text-left">Invoice Number</th>
          <th className="text-xs font-semibold uppercase tracking-wide px-4 py-3 text-left">Invoice Date</th>
          <th className="text-xs font-semibold uppercase tracking-wide px-4 py-3 text-right">Total Amount</th>
          <th className="text-xs font-semibold uppercase tracking-wide px-4 py-3 text-right">Number of Items</th>
          </tr>
        </thead> 
        <tbody className="divide-y divide-slate-200">
        {
         sales.length===0?
         (
          <tr>
            <td colSpan={4} className="px-4 py-6 text-center text-slate-500">There are no sales to show.
          </td>
          </tr>
         ):filteredSales.length===0
         ?(<tr><td colSpan={4} className="px-4 py-6 text-center text-slate-500">No invoices match your search.</td></tr>)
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