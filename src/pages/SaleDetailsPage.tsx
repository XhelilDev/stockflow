import type { Sale } from "../types/sale";
import { Link, useParams } from "react-router";




type SalesPageProps={
  sales:Sale[];
  onCancelSale:(
    saleId:string
  )=>void
  
}
export default function SaleDetailsPage({sales,onCancelSale

}:SalesPageProps) {

  const {saleId}=useParams<{
    saleId:string;
  }>();

  const selectedSale=sales.find((sale)=>sale.id===saleId);
 

if (!selectedSale) {
  return (
    <p>
      The sale does not exist or may have been deleted.
    </p>
  );
}

const selectedSaleId = selectedSale.id;

function handleCancelSale() {
  const shouldCancel = window.confirm(
    "Are you sure you want to cancel this sale?"
  );

  if (shouldCancel) {
    onCancelSale(selectedSaleId);
  }
}


  return (
  !selectedSale?
  (
  <p>The sale does not exist or may have been deleted.</p>
  ):(
  <section>
  <div className="gap-3 sm:flex justify-between">
  <h1 className="text-2xl font-bold text-slate-900">
    Sale details
  </h1>
  <Link to="/sales" className="text-blue-600 font-medium hover:underline">
  Back to sales
  </Link>
   </div>
    <div className="mt-6 px-5 py-6 border rounded-xl overflow-hidden border-slate-200 bg-white shadow-sm grid md:grid-cols-2 gap-4">
    <div>
    <p className="text-slate-500 font-medium text-sm">Invoice</p>
    <p className="text-slate-900 font-semibold mt-1">{selectedSale.invoiceNumber}</p>
    </div>
    <div>
    <p className="text-slate-500 font-medium text-sm">Date</p>
    <p className="text-slate-900 font-semibold mt-1">
    {new Date(selectedSale.createdAt).toLocaleString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                          })}
    </p>
    </div>
    <div>
      <p className="text-slate-500 font-medium text-sm">Total amount:</p>
      <p className="text-slate-900 font-semibold mt-1">{selectedSale.totalAmount.toFixed(2)} €</p>
    </div>
    <div>
    <p className="text-slate-500 font-medium text-sm">Number of items</p>
    <p className="text-slate-900 font-semibold mt-1">{selectedSale.items.length}</p>
    </div>
    <div>
    <p className="text-slate-500 font-medium text-sm">Status</p>
   {selectedSale.status==="completed"?
    <div className="mt-1 gap-2 flex items-center">
    <p className="text-green-500 font-medium">Completed</p>
    <button type="button" className="text-red-500 font-medium hover:underline" onClick={handleCancelSale}>
    Cancel Sale
    </button>
    </div>
    :
    <p className="text-red-500">Cancelled</p>
    }
    </div>  
    </div>
    <div className="mt-6">
    <h2 className="tex-lg font-semibold text-slate-900 mb-3">Sale items</h2>
    <div className="border rounded-xl  border-slate-200 shadow-sm overflow-x-auto bg-white">
    <table className="w-full">
     <thead className="bg-slate-50 border-b border-slate-200">
     <tr>
     <th className="font-semibold text-xs uppercase tracking-wide px-4 py-3 text-left">Product</th>
     <th className="font-semibold text-xs uppercase tracking-wide px-4 py-3 text-left">SKU</th>
     <th className="font-semibold text-xs uppercase tracking-wide text-right px-4 py-3">Quantity</th>
     <th className="font-semibold text-xs uppercase tracking-wide text-right px-4 py-3">Unit Price</th>
     <th className="font-semibold text-xs uppercase tracking-wide text-right px-4 py-3">Subtotal</th>
     </tr>
     </thead>
     <tbody className="divide-y divide-slate-200">
    {selectedSale.items.length===0?

      (
        <tr>
        <td colSpan={5} className="px-4 py-6 text-center text-slate-500">No items recorded for this sale.</td>
        </tr>
      )
      :(selectedSale.items.map((item)=>{
      const subTotal=item.quantity*item.unitPrice;
    
      
      return (
     <tr key={item.id} className="hover:bg-slate-50 transition-colors">
      <td className="px-4 py-3">{item.productName}</td>
      <td className="px-4 py-3">{item.productSku}</td>
      <td className="text-right tabular-nums px-4 py-3">{item.quantity}</td>
      <td className="text-right whitespace-nowrap tabular-nums px-4 py-3">{item.unitPrice.toFixed(2)} €</td>
      <td className="text-right whitespace-nowrap tabular-nums px-4 py-3">{subTotal.toFixed(2)} €</td>
      </tr>
      );  
    }))}
    </tbody>
    </table>
    </div>
    </div>
  </section>
  )
)
}