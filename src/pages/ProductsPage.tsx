import { Link } from "react-router";
// import { mockProducts } from "../data/mockProducts";
import { useState } from "react";
import type { ProductCategory } from "../types/product";
import type { Product } from "../types/product";

type CategoryFilter=
|"all"
| ProductCategory;

type ProductsPageProps={
    products:Product[];
    onDeleteProduct:(
        productId:string
    )=>void;
};



type StockFilter=
| "all"
| "in-stock"
| "low-stock"




function ProductsPage({
  products,
  onDeleteProduct,
}: ProductsPageProps) {
    const [searchTerm,setSearchTerm]=useState("");
    const [selectedCategory,setSelectedCategory]=useState<CategoryFilter>("all");
    const [selectedStock,setSelectedStock] = useState<StockFilter>("all");
    const totalProducts=products.length;

    const normalizedSearchTerm=searchTerm.trim().toLowerCase();

    const filteredProducts=products.filter((product)=>{
        const matchesSearch=product.name
        .toLowerCase()
        .includes(normalizedSearchTerm)||
        product.sku
        .toLowerCase()
        .includes(normalizedSearchTerm);
            const isLowStock =product.stock <= product.minimumStock;

                    let matchesStock = true;

                    if (selectedStock === "low-stock") {
                    matchesStock = isLowStock;
                    }

                    if (selectedStock === "in-stock") {
                    matchesStock = !isLowStock;
                    }
                const matchesCategory=selectedCategory==='all'||product.category===selectedCategory;
                return (
                matchesSearch&&
                matchesCategory&&
                 matchesStock
                );
        
 });


    function clearFilters(){
        setSearchTerm("");
        setSelectedCategory("all");
        setSelectedStock("all")
    }
    const hasActiveFilters =
        searchTerm.trim() !== "" ||
        selectedCategory !== "all" ||
        selectedStock !== "all";
        function handleDelete(
        productId: string,
        productName: string
        ) {
     
        const shouldDelete = window.confirm(
            `Are you sure you want to delete "${productName}"?`
        );
            console.log(
            "shouldDelete:",
            shouldDelete
        );

        if (!shouldDelete) {
            return;
        }

        onDeleteProduct(productId);
        }

    return(
        <section>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between ">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                    Products
                    </h1>
                    <p>
                    {totalProducts} products in inventory.
                    </p>
                </div>
                
                <Link
                to="/products/new"
                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                >
                   Add Product
                </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
                <label
                htmlFor="product-search"
                className="mb-2 block
                    text-sm font-medium
                    text-slate-700"
                >
                Search products
                </label>
                <input
                id="product-search"
                type="search"
                value={searchTerm}
                onChange={(event) =>
                    setSearchTerm(event.target.value)
                }
                placeholder="Search by name or SKU..."
                className="rounded-lg
                    border border-slate-300
                    px-3 py-2 text-sm
                    text-slate-900 outline-none
                    placeholder:text-slate-400
                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-100"
                />
            </div>
            <div>
                <label
                htmlFor="category-filter"
                className="mb-2 block
                    text-sm font-medium
                    text-slate-700"
                >
                Category
                </label>

                <select
                id="category-filter"
                value={selectedCategory}
                onChange={(event) =>
                    setSelectedCategory(
                    event.target.value as CategoryFilter
                    )
                }
                className="w-full rounded-lg
                    border border-slate-300
                    bg-white px-3 py-2
                    text-sm text-slate-900
                    outline-none
                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-100"
                >
                <option value="all">
                    All categories
                </option>

                <option value="accessories">
                    Accessories
                </option>

                <option value="electronics">
                    Electronics
                </option>

                <option value="office">
                    Office
                </option>

                <option value="other">
                    Other
                </option>
                </select>
            </div>
            <div>
                 <label 
                 htmlFor="stock-filter"
                 className="mb-2 block text-sm font-medium text-slate-700"
                 >
                    Stock Filter
                </label>
                <select
                id="stock-filter"
                value={selectedStock}
                 onChange={(e)=>setSelectedStock(e.target.value as StockFilter)}
                className="w-full rounded-lg
                border border-slate-300
                bg-white px-3 py-2
                text-sm text-slate-900
                outline-none
                focus:border-blue-500
                focus:ring-2 focus:ring-blue-100"
                >
                   
                <option value="all">
                    All stock
                    </option>

                    <option value="in-stock">
                    In stock
                    </option>

                    <option value="low-stock">
                    Low stock
                    </option>
                </select>
            </div>
            <div className="flex items-end">
                <button
                    type="button"
                    onClick={clearFilters}
                    disabled={!hasActiveFilters}
                    className="w-full rounded-lg
                        border border-slate-300
                        bg-white px-4 py-2
                        text-sm font-medium text-slate-700
                        transition hover:bg-slate-50
                        disabled:cursor-not-allowed
                        disabled:opacity-50"
                    >
                    Clear filters
                    </button>   
            </div>
                <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-slate-600">
                    Showing{" "}
                    <span className="font-semibold text-slate-900">
                    {filteredProducts.length}
                    </span>{" "}
                    of{" "}
                    <span className="font-semibold text-slate-900">
                    {products.length}
                    </span>{" "}
                    products
                </p>
            </div>
            </div>
        <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
         <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
            <tr>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Product
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Category
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Price
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Stock
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Actions
                </th>
            </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
                {
                    filteredProducts.length===0?
                    (
                     <tr>
                          <td
                           colSpan={5}
                           className="px-5 py-10
                            text-center text-sm
                            text-slate-500"
                        >
                        {products.length === 0
                            ? "No products in inventory."
                            : `No products found for
                            "${searchTerm.trim()}".`}
                         </td>
                    </tr>
                    ):
                    (
                    filteredProducts.map((product)=>{
                        
                        const isLowStock=product.stock<=product.minimumStock

                        return(
                        <tr key={product.id}
                         className="transition-colors hover:bg-slate-50">
                        <td className="whitespace-nowrap px-5 py-4">
                            <p className="font-medium text-slate-900">{product.name}</p>
                            <p className="mt-1 text-sm text-slate-500">{product.sku}</p>
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-sm capitalize text-slate-600">
                            {product.category} 
                        </td> 
                        <td  className="whitespace-nowrap px-5 py-4 text-sm font-medium tabular-nums text-slate-900">
                            {product.price.toFixed(2)} €
                        </td>
                         <td  className="whitespace-nowrap px-5 py-4">
                            {isLowStock?(
                            <span className="inline-flex rounded-full bg-amber-100 px-2 py-1 text-xs font-medium text-amber-700">Low Stock</span>
                            ):(
                            <span className="inline-flex rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700"> In Stock</span>
                            )}
                            <p className="mt-2 text-xs text-slate-500">
                            {product.stock} units · Minimum:{" "}
                            {product.minimumStock}
                           </p>
                        </td>
                         <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                            <Link
                            to={`/products/${product.id}/adjust-stock`}
                            className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
                            >
                            Adjust
                            </Link>
                            <Link
                            to={`/products/${product.id}/edit`}
                            className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
                            >
                            Edit
                            </Link>

                            <button type="button" onClick={()=>handleDelete(product.id,product.name)}
                            className="text-sm font-medium text-red-600 hover:text-red-700 hover:underline"
                            >
                                Delete
                            </button>
                            </div>
                        </td>
                    </tr>
                        )}
                    )) 
                }
            </tbody>
            </table>
         </div>
        </div>
        </section>
    
    )
}

export default ProductsPage;