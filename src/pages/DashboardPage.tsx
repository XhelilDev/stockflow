import StatCard from "../components/dashboard/StatCard";
import { Link } from "react-router";
import type { Product } from "../types/product";
import type { Sale } from "../types/sale";

type DashboardPageProps={
  products:Product[];
  sales:Sale[];
}
type DashboardStat = {
  id: string;
  title: string;
  value: string | number;
};

export default function DashboardPage({
  products,
  sales,
}:DashboardPageProps){
  const totalProducts=products.length;



const lowStockProducts=products.filter((product)=>
  product.stock<=product.minimumStock 
);

const today = new Date().toDateString();


const todaysSales = sales.filter(
  (sale) => new Date(sale.createdAt).toDateString() === today&&sale.status==="completed"
);

const todaysRevenue=todaysSales.reduce(
  (total,sales)=> total+sales.totalAmount,
  0
);

const recentSales=[...sales]
.sort(
  (salesA,salesB)=>
  new Date(salesB.createdAt).getTime()-
  new Date(salesA.createdAt).getTime()
)
.slice(0,2);

const dashboardStats: DashboardStat[] = [
  {
    id: "total-products",
    title: "Total products",
    value: totalProducts,
  },
  {
    id: "low-stock",
    title: "Low stock products",
    value: lowStockProducts.length,
  },
  {
    id: "today-sales",
    title: "Today's sales",
    value: todaysSales.length,
  },
  {
    id: "today-revenue",
    title: "Today's revenue",
    value: `${todaysRevenue.toFixed(2)} €`,
  },
];
    return (
        <section>
            <div>
                <h1 className="text-2xl font-bold text-slate-900">
                    Dashboard
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                    Overview of your inventory and sales
                </p>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                 {dashboardStats.map((stat)=>(
                    <StatCard
                     key={stat.id}
                     title={stat.title}
                     value={stat.value}
                    />
                 ))}
              </div>
              <section className="mt-8 rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Low stock products
                </h2>
              <p className="mt-1 text-sm text-slate-500">
                Products that have reached their minimum stock level.
             </p>
             </div>
               <Link
                to="/products"
                className="shrink-0 text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
                >
                View all products
              </Link>
              </div>
                <div className="divide-y divide-slate-200">
                 {lowStockProducts.length===0 ? (
                   <p className="px-5 py-6 text-sm text-slate-500">
                    All products have sufficient stock.
                    </p>
                 ):(
                 lowStockProducts.map((product) =>(
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-4 px-5 py-4"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-900">
                      {product.name}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      SKU: {product.sku}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-sm font-semibold text-amber-700">
                      {product.stock} units
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Minimum: {product.minimumStock}
                    </p>
                  </div>
                </div>
                )))}
                </div>
              </section>
              <section className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm ">
                <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    Recent Sales
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    The most recent recorded sales
                  </p>
                  </div>
                  <Link 
                  to="/sales"
                  className="shrink-0 text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
                  >
                  View all sales
                  </Link>
                </div>
                <div className="divide-y divide-slate-200">
                  {
                  recentSales.length===0?(
                  <p className="px-5 py-6 text-sm text-slate-500">No sales have been recorded yet.</p>
                  )
                  :
                  (recentSales.map((sale)=>(
                    <div 
                    key={sale.id}
                    className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-slate-50"
                    >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                        className={`inline-flex items-center rounded-full
                          px-2 py-1 text-xs font-medium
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
                     <Link
                     to={`/sales/${sale.id}`}
                     className="font-medium text-slate-900 hover:text-blue-600 hover:underline"
                     >                    
                      {sale.invoiceNumber}
                     </Link>
                      </div>
                        <p className="mt-1 ml-1 text-sm text-slate-500">
                        {new Date(sale.createdAt).toLocaleString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        })}
                      </p>
                      </div>
                       <p className="shrink-0 whitespace-nowrap text-sm font-semibold tabular-nums text-slate-900">
                        {sale.totalAmount.toFixed(2)} €
                       </p>
                    </div>
                  )))}
                </div>
              </section>
        </section>
        
    )
}