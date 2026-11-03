import { useState } from "react";
import {
  NavLink,
  Outlet,
} from "react-router";

const navigationItems = [
  {
    to: "/dashboard",
    label: "Dashboard",
  },
  {
    to: "/products",
    label: "Products",
  },
  {
    to: "/stock",
    label: "Stock",
  },
  {
    to: "/sales/new",
    label: "New sale",
  },
  {
    to: "/sales",
    label: "Sales history",
  },
];

export default function AppLayout() {
    const [isMenuOpen,setIsMenuOpen]=useState(false);
  return (
    <div className="min-h-screen bg-slate-100 md:grid md:grid-cols-[240px_1fr]">
     <aside className={[
        "fixed inset-y-0 left-0 z-50 w-4/5 max-x-xs bg-slate-900 text-white",
        "transform transition-transform duration-200",
        "md:static md:min-h-screen md:w-auto md:max-w-none md:translate-x-0",
        isMenuOpen
        ?"translate-x-0"
        :"-translate-x-full"
     ].join(" ")}>
       <div className="flex items-start justify-between border-b border-slate-700 px-6 py-5">
        <div>
            <p className="text-xl font-bold">
                StockFlow
            </p>

            <p className="mt-1 text-sm text-slate-400">
                Inventory management
            </p>
        </div>

        <button
          type="button"
          aria-label="Close navigation menu"
          className="rounded-md p-2 text-xl text-slate-300 hover:bg-slate-800 hover:text-white md:hidden"
          onClick={() => setIsMenuOpen(false)}
         >
          <span aria-hidden="true">✕</span>
        </button>
      </div>
        <nav className="flex flex-col gap-2 px-4 py-4">        
            {navigationItems.map((item)=>(
            <NavLink
             key={item.to}
             to={item.to}
             onClick={()=>setIsMenuOpen(false)}
             className={({isActive})=>
             [
                "whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                  ? "bg-blue-600"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
             ].join(" ")
            }
            >
            {item.label}
            </NavLink>
        ))
        }
        </nav>
     </aside>
       {isMenuOpen && (
    <button
      type="button"
      aria-label="Close navigation menu"
      className="fixed inset-0 z-40 bg-slate-950/50 md:hidden"
      onClick={() => setIsMenuOpen(false)}
    />
  )}
     <div className="min-w-0">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4 md:px-8">
         <div className="flex items-center gap-3">
            <button
             type="button"
             aria-label="Toggle navigation menu"
             aria-expanded={isMenuOpen}
             className="rounded-md border-slate-300 p-2 text-xl text-slat-700 hover:bg-slate-50 md:hidden"
             onClick={() => setIsMenuOpen(true)}
            >
                <span aria-hidden="true">
                <span aria-hidden="true">☰</span>
                </span>
            </button>
            <div>
                <p className="font-semibold text-slate-900">
                    Inventory workspace
                </p>
                <p className="hidden text-sm text-slate-500 sm:block">
                 Manage products,stock and sales 
                </p>
            </div>
         </div>
         <button
         type="button"
         className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
         >
            Log out
         </button>
        </header>
        <main className="p-4 md:p-8">
            <Outlet/>
        </main>
     </div>
    </div>
   
  );
}