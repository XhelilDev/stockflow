import { useState
 } from "react";
 import type { SubmitEvent } from "react";
import type { Product } from "../types/product";
import { useParams,useNavigate,Link } from "react-router";

type AdjustStockPageProps={
    products:Product[];
    onAdjustStock: (
    productId: string,
    newStock: number
    ) => void;
};

type AdjustmentType=
  | "add"
  | "remove";

export default function AdjustStockPage({
  products,onAdjustStock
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

    const newStock=adjustmentType==="add"
    ?productToAdjust.stock+numericQuantity
    :productToAdjust.stock-numericQuantity;

    onAdjustStock(productToAdjust.id,newStock)

    console.log({
      productId: productToAdjust.id,
      adjustmentType,
      quantity: numericQuantity,
      newStock,
      reason: reason.trim(),
    });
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
    </section>
   
  )
}