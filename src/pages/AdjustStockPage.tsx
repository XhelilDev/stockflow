import { useState
 } from "react";
 import type { SubmitEvent } from "react";
import type { Product } from "../types/product";
import { useParams,useNavigate,Link } from "react-router";
import type {AdjustmentType,NewStockAdjustment,StockAdjustment} from "../types/stockAdjustment";

type AdjustStockPageProps={
    products:Product[];
     stockAdjustments: StockAdjustment[];
    onAdjustStock: (
     newStockAdjustment: NewStockAdjustment
    ) => void;
};

export default function AdjustStockPage({
  products,onAdjustStock,stockAdjustments
}:AdjustStockPageProps) {

  const [quantity,setQuantity]=useState("");
  const [adjustmentType,setAdjustmentType]=useState<AdjustmentType>('add');
  const [reason,setReason]=useState("");
  const [error,setError]=useState<string | null>(null);
   const navigate=useNavigate();
   const {productId}=useParams<{
    productId:string;
    }>();

    const  productToAdjust=products.find((product)=>product.id===productId);

    
    if (! productToAdjust){
      return <p>Product not found!</p>
    }

        const productStockAdjustments =
        stockAdjustments.filter(
          (adjustment) =>
            adjustment.productId ===
            productToAdjust.id
        );

    console.log(productStockAdjustments);

    function handleSubmit(event: SubmitEvent<HTMLFormElement>){
      event.preventDefault();
      setError(null);
      const numericQuantity=Number(quantity);
    if(!Number.isInteger(numericQuantity)||numericQuantity<=0){
      setError("Quantity must be a positive whole number.");
      return;
    }
    
    if (reason.trim()===""){
      setError("Reason is required.");
      return;
    }

    if(!productToAdjust){
      return;
    }
    
    if(adjustmentType==="remove"&&numericQuantity>productToAdjust.stock){
      setError(`Only ${productToAdjust.stock} units are available.`)
      return;
    }

      const newStockAdjustment:
      NewStockAdjustment = {
        productId: productToAdjust.id,
        adjustmentType,
        quantity: numericQuantity,
        reason: reason.trim(),
      };
      onAdjustStock(newStockAdjustment);
      navigate("/products");
    }

  return (
    <section className="max-w-3xl">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
        <h1 className="text-2xl font-bold text-slate-900">Adjust Stock</h1>
       <p className="mt-1 text-sm text-slate-600">Add or remove stock for the selected product.</p>
       </div>
       <Link to="/products" className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline">Back to products</Link>
      </div>
      <div className="mt-6 grid gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-3">
        <div>
          <p className="text-sm font-medium text-slate-500">Product</p>
          <p className="mt-1 font-semibold text-slate-900">{productToAdjust.name}</p>
        </div>

        <div>
          <p className="text-sm font-medium text-slate-500">SKU</p>
          <p className="mt-1 font-semibold text-slate-900">{productToAdjust.sku}</p>
        </div>

        <div>
          <p className="text-sm font-medium text-slate-500">Current stock</p>
          <p className="mt-1 font-semibold text-slate-900">{productToAdjust.stock}</p>
        </div>
      </div>
      <form className="mt-6 border gap-3 shadow-sm p-6 border-slate-200 rounded-2xl bg-white" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-4 sm:grid-cols-2 items-center">
        <div>
        <label className="block mb-1 text-sm text-slate-900 font-semibold" htmlFor="adjustment-type">Adjustment type</label>
        <select id="adjustment-type" className="w-full border border-slate-200 rounded-lg p-1.5
         focus:ring-2
        focus:border-blue-500
        focus:ring-blue-100" value={adjustmentType} onChange={(e)=>setAdjustmentType(e.target.value as AdjustmentType)}>
          <option value="add">Add</option>
          <option value="remove">Remove</option>
        </select>
        </div>
        <div>
        <label className="block text-sm mb-1 text-slate-900 font-semibold" htmlFor="quantity">Quantity</label>
        <input
        id="quantity"
        type="number"
        min={1}
        step={1}
        className="w-full rounded-lg
        border border-slate-200 px-3 py-2
        text-sm text-slate-900
        outline-none
        focus:ring-2
        focus:border-blue-500
        focus:ring-blue-100"
        value={quantity}
        onChange={(e)=>setQuantity(e.target.value)}
        />
        </div>
        <div className="sm:col-span-2">
        <label className="block text-slate-900 mb-1 text-sm font-semibold" htmlFor="reason">Reason</label>
        <textarea
        id="reason"
        className="w-full border border-slate-200 px-3 py-2 rounded-lg outline-none  
        focus:border-blue-500
        focus:ring-blue-100
        focus:ring-2"
        value={reason}
        onChange={(e)=>setReason(e.target.value)}
        />
        </div>
        </div>
        <div className="flex flex-col gap-3
        sm:items-end"
        >
          {error && (
            <p
              role="alert"
              className="self-start text-sm
                font-medium text-red-600"
            >
              {error}
            </p>
          )}
            <button
              type="submit"
              className="inline-flex items-center
                justify-center rounded-lg
                bg-blue-600 px-4 py-2
                text-sm font-medium text-white
                transition-colors hover:bg-blue-700"
            >
              Save adjustment
            </button>
        </div>
      </form>
      <h2 className="text-xl mt-4 font-semibold text-slate-900">Adjustment history</h2>
      <div className="mt-4 overflow-hidden
        rounded-xl border border-slate-200
      bg-white shadow-sm">
      <div className="overflow-x-auto">
         <table className="min-w-full">
          <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
            <tr className="font-semibold text-sm">
              <th scope="col" className="text-xs font-semibold uppercase tracking-wide px-4 py-3 text-left">
                Type
              </th>
              <th scope="col" className="text-xs font-semibold uppercase tracking-wide px-4 py-3 text-right">
                Quantity
              </th>
              <th scope="col" className="text-xs font-semibold uppercase tracking-wide px-4 py-3 text-left">
                Reason
              </th>
              <th scope="col" className="text-xs font-semibold uppercase tracking-wide px-4 py-3 text-right">
                Date
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {productStockAdjustments.length===0?
            (
              <tr><td colSpan={4} className="px-4 py-6 text-center text-slate-500">No stock adjustments recorded for this
              product.</td></tr>
             ):
              productStockAdjustments.map((productStockAdjustment)=>
                <tr className="hover:bg-slate-50 transition-colors" key={productStockAdjustment.id}>
                  <td className="px-4 py-3 text-left">
                    <span
                      className={`inline-flex rounded-full
                        px-2.5 py-1 text-xs font-medium
                        ${
                          productStockAdjustment.adjustmentType ===
                          "add"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                     >
                      {productStockAdjustment.adjustmentType ===
                         "add"
                        ? "Add"
                        : "Remove"}
                    </span>
                  </td>
                    <td
                    className={`px-4 py-3 text-right
                      font-semibold tabular-nums
                      ${
                        productStockAdjustment.adjustmentType ===
                        "add"
                          ? "text-green-700"
                          : "text-red-700"
                      }`}
                  >
                    {productStockAdjustment.adjustmentType ===
                    "add"
                      ? `+${productStockAdjustment.quantity}`
                      : `-${productStockAdjustment.quantity}`}
                  </td>
                  <td className="px-4 py-3 text-left">
                  {productStockAdjustment.reason}
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">{new Date(
                    productStockAdjustment.createdAt
                  ).toLocaleString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}</td>
                </tr>
              )
             }
          </tbody>
         </table>
      </div>
      </div>
    </section>
   
  )
}