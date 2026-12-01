import { useState } from "react";
import type { Product } from "../types/product";
import type { NewSale,SaleItem } from "../types/sale";
import { useNavigate } from "react-router";

type NewSalePageProps={
  products:Product[];
  onCompleteSale:(
    newSale:NewSale
  )=>void
};

export default function NewSalePage({
  products,
  onCompleteSale,
}:NewSalePageProps) {
  
  const navigate = useNavigate();
  const [selectedProductId,setSelectedProductId]=useState("");
  const [quantity,setQuantity]=useState("1");
  const [saleItems, setSaleItems] =
  useState<SaleItem[]>([]);

const [error, setError] =
  useState<string | null>(null);

  function handleAddItem() {
  setError(null);

  const selectedProduct = products.find(
    (product) =>
      product.id === selectedProductId
  );

  const numericQuantity =
    Number(quantity);

  if (!selectedProduct) {
    setError(
      "Please select a product."
    );
    return;
  }

  if (
    !Number.isInteger(numericQuantity) ||
    numericQuantity <= 0
  ) {
    setError(
      "Quantity must be a positive whole number."
    );
    return;
  }

  const existingItem = saleItems.find(
    (item) =>
      item.productId ===
      selectedProduct.id
  );

  const totalRequestedQuantity =
    (existingItem?.quantity ?? 0) +
    numericQuantity;

  if (
    totalRequestedQuantity >
    selectedProduct.stock
  ) {
    setError(
      `Only ${selectedProduct.stock} units are available.`
    );
    return;
  }

  if (existingItem) {
    setSaleItems(
      (previousItems) =>
        previousItems.map((item) =>
          item.productId ===
          selectedProduct.id
            ? {
                ...item,
                quantity:
                  totalRequestedQuantity,
              }
            : item
        )
    );
  } else {
    const newItem: SaleItem = {
      id: crypto.randomUUID(),
      productId: selectedProduct.id,
      productName:selectedProduct.name,
      productSku: selectedProduct.sku,
      quantity: numericQuantity,
      unitPrice: selectedProduct.price,
    };

    setSaleItems(
      (previousItems) => [
        ...previousItems,
        newItem,
      ]
    );
  }

  setSelectedProductId("");
  setQuantity("1");
}


function removeItem(saleItemId:string){
  setSaleItems((previousSaleItems)=>previousSaleItems.filter((saleItem)=>saleItem.id!==saleItemId))
}

function handleCompleteSale() {
  if (saleItems.length === 0) {
    setError(
      "Add at least one product before completing the sale."
    );
    return;
  }

  const unavailableItem=saleItems.find((item)=>{
    const currentProduct=products.find((product)=>product.id===item.productId
  );
    return (
      !currentProduct||item.quantity>currentProduct.stock
    )
  });
    if(unavailableItem){
      setError(
        `There is not enough stock for "${unavailableItem.productName}".`
      );
      return;
    }

  const newSale: NewSale = {
    items: saleItems,
    totalAmount,
  };
  setError(null);
  onCompleteSale(newSale);
  navigate("/sales");
}

const totalAmount=saleItems.reduce((total,item)=>total+item.quantity*item.unitPrice,0)

   
  return(
      <section>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">New Sale</h1>
          <p className="mt-1 text-sm text-slate-600">
          Select products and quantities
          to create a new sale.
          </p>
        </div>
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label 
            htmlFor="product"
            className="mb-2 block text-sm font-medium text-slate-700"
            >
              Product
            </label>
            <select 
            id="product"
            value={selectedProductId}
            onChange={(event)=>setSelectedProductId(event.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
            >
              <option value="">
                Select a product
              </option>
              {products.map((product)=>(
               <option
                key={product.id}
                value={product.id}
              >
                {product.name} — Stock:
                {" "}
                {product.stock}
              </option>
              ))

              }
            </select>
          </div>
            <div>
            <label
              htmlFor="quantity"
              className="mb-2 block
                text-sm font-medium
                text-slate-700"
            >
              Quantity
            </label>

            <input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(event) =>
                setQuantity(
                  event.target.value
                )
              }
              className="w-full rounded-lg
                border border-slate-300
                px-3 py-2 text-sm
                text-slate-900"
            />
          </div>
          </div>
              {error && (
                  <p className="mt-4 text-sm font-medium text-red-600"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleAddItem}
                  className="mt-4 rounded-lg
                    bg-blue-600 px-4 py-2
                    text-sm font-medium text-white
                    hover:bg-blue-700"
                >
                  Add item
                </button>
        </div>
        <section className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
         <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-lg font-semibold text-slate-900">
           Sale items
          </h2>
          <p>
            Products included in this sale.
          </p>
         </div>
         {
          saleItems.length===0?(
            <p className="px-5 py-8 text-center text-sm text-slate-500">
              No items added to this sale.
            </p>
          ):(
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Product
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Quantity
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Unit price
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Subtotal
                  </th>
                  <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {
                  saleItems.map((item)=>{
                    const subtotal=item.quantity*item.unitPrice;
                  return(
                    <tr key={item.id} className="transition-colors hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-900">
                          {item.productName}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                        SKU:{item.productSku}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right text-sm text-slate-700">
                        {item.quantity}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right text-sm tabular-nums text-slate-700">
                        {item.unitPrice.toFixed(2)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right text-sm font-semibold tabular-nums text-slate-900">
                        {subtotal.toFixed(2)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right"
                      >
                        <button type="button"
                          onClick={() =>removeItem(item.id)}
                          className="text-sm font-medium text-red-600 hover:text-red-700
                            hover:underline"
                          >
                          Remove
                        </button>
                      </td>
                    </tr>
                  )
                  })
                  
                }
              </tbody>
            </table>
          </div>
          )}
          {saleItems.length > 0 && (
            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-5 py-4"
            >
              <p
                className="text-sm font-medium
                  text-slate-600"
              >
                Total
              </p>

              <p
                className="text-lg font-bold
                  tabular-nums text-slate-900"
              >
                {totalAmount.toFixed(2)} €
              </p>
            </div>
          )}
        </section>
        <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={handleCompleteSale}
          className="rounded-lg
            bg-emerald-600
            px-5 py-2.5
            text-sm font-semibold
            text-white
            hover:bg-emerald-700"
          >
            Complete sale
         </button>
            </div>
      </section>
   );
 
}