import {
  Navigate,
  Route,
  Routes,
} from "react-router";
import { useState } from "react";
import DashboardPage from "./pages/DashboardPage";
import ProductsPage from "./pages/ProductsPage";
import NotFoundPage from "./pages/NotFoundPage";
import AppLayout from "./layouts/AppLayout";
import LoginPage from "./pages/LoginPage";
import NewSalePage from "./pages/NewSalePage";
import ProductFormPage from "./pages/ProductFormPage";
import SaleDetailsPage from "./pages/SaleDetailsPage";
import SalesPage from "./pages/SalesPage";
import { mockProducts } from "./data/mockProducts";
import type { Product,NewProduct,ProductUpdates } from "./types/product";
import { mockSales } from "./data/mockSales";
import type {NewSale, Sale } from "./types/sale";
import type { StockAdjustment,NewStockAdjustment } from "./types/stockAdjustment";
import AdjustStockPage from "./pages/AdjustStockPage";


function App() {

  const [products,setProducts]=useState<Product[]>(mockProducts);
  const [sales,setSales]=useState<Sale[]>(mockSales);
  const [stockAdjustments,setStockAdjustments]=useState<StockAdjustment[]>([]);
  
  
  function addProduct(
    newProduct:NewProduct
  ){
    const productWithId:Product={
      id:crypto.randomUUID(),
      ...newProduct
    }
    setProducts((previousProducts)=>[
      ...previousProducts,
      productWithId,
    ]);
  }

  function updateProduct(
    productId:string,
    updates:ProductUpdates
  ){
    setProducts((previousProducts)=>
     previousProducts.map((product)=>
       product.id===productId
         ?{
            ...product,
            ...updates,
         }
         :product
    )
    );
  }

  function deleteProduct(
    productId:string
  ){
    setProducts((previousProducts)=>
    previousProducts.filter(
      (product)=>product.id!==productId
    )
  );
  }

 function completeSale(
  newSale: NewSale
) {
  const completedSale: Sale = {
    id: crypto.randomUUID(),
    invoiceNumber:
      `INV-${Date.now()}`,
    items: newSale.items,
    totalAmount:
      newSale.totalAmount,
    createdAt:
      new Date().toISOString(),
    status:"completed",
  };

  setSales((previousSales) => [
    completedSale,
    ...previousSales,
  ]);

  setProducts((previousProducts) =>previousProducts.map((product) => {
          const soldItem =newSale.items.find((item) =>item.productId===product.id);

          if (!soldItem) {
            return product;
          }

          return {
            ...product,
            stock:
              product.stock -
              soldItem.quantity,
          };
        }
      )
  );
}

function cancelSale(
  saleId:string,
){

    const selectedSale=sales.find((sale)=>sale.id===saleId);

    if(!selectedSale||selectedSale.status==="cancelled"){
      return;
    }

    setProducts((previousProduct)=>previousProduct.map((product)=>{

      const soldItem=selectedSale.items.find((item)=>item.productId===product.id);
       if (!soldItem) {
            return product;
          }

          return {
            ...product,
            stock:
              product.stock +
              soldItem.quantity,
          };
    }
         
   ))

    setSales((previousSales)=>previousSales.map((sale)=>
      sale.id===saleId?{...sale,status:"cancelled"}:sale
    ))

}

function adjustProductStock(
  newStockAdjustment: NewStockAdjustment
) {
  setProducts((previousProducts)=>
    previousProducts.map((product)=>
      product.id===newStockAdjustment.productId
  ?{
    ...product,stock:newStockAdjustment.adjustmentType==="add"
    ?product.stock+newStockAdjustment.quantity
    :product.stock - newStockAdjustment.quantity
  }
  :product
  ))
  const stockAdjustment:StockAdjustment={
    ...newStockAdjustment,
    id: crypto.randomUUID(),
     createdAt:
      new Date().toISOString(),
  }
  setStockAdjustments((previousStockAdjustments)=>[
    stockAdjustment,
    ...previousStockAdjustments
  ])
}


  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate
            to="/dashboard"
            replace
          />
        }
      />

      <Route
        path="/login"
        element={<LoginPage />}
      />

      <Route element={<AppLayout />}>
        <Route
          path="dashboard"
          element={<DashboardPage products={products} sales={sales} />}
        />

        <Route
          path="products"
          element={<ProductsPage 
            products={products}
             onDeleteProduct={deleteProduct} 
            />
          }
        />

        <Route
          path="products/new"
          element={
          <ProductFormPage 
            products={products} 
            onAddProduct={addProduct} onUpdateProduct={updateProduct} 
          />
        }
        />

        <Route
          path="products/:productId/edit"
          element={<ProductFormPage
            products={products}
            onAddProduct={addProduct}
            onUpdateProduct={updateProduct} 
            />
          }
        />

        <Route
          path="/products/:productId/adjust-stock"
          element={<AdjustStockPage products={products} stockAdjustments={stockAdjustments} onAdjustStock={adjustProductStock} />}
        />

        <Route
          path="sales/new"
          element={<NewSalePage products={products} onCompleteSale={completeSale} />}
        />

        <Route
          path="sales"
          element={<SalesPage sales={sales} />}
        />

        <Route
          path="sales/:saleId"
          element={<SaleDetailsPage sales={sales} onCancelSale={cancelSale} />}
        />
      </Route>

      <Route
        path="*"
        element={<NotFoundPage />}
      />
    </Routes>
  );
}

export default App;