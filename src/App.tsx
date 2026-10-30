import {
  Navigate,
  Route,
  Routes,
} from "react-router";
import DashboardPage from "./pages/DashboardPage";
import ProductsPage from "./pages/ProductsPage";
import NotFoundPage from "./pages/NotFoundPage";
import AppLayout from "./layouts/AppLayout";
import LoginPage from "./pages/LoginPage";
import NewSalePage from "./pages/NewSalePage";
import ProductFormPage from "./pages/ProductFormPage";
import SaleDetailsPage from "./pages/SaleDetailsPage";
import SalesPage from "./pages/SalesPage";
import StockPage from "./pages/StockPage";

function App() {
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
          element={<DashboardPage />}
        />

        <Route
          path="products"
          element={<ProductsPage />}
        />

        <Route
          path="products/new"
          element={<ProductFormPage />}
        />

        <Route
          path="products/:productId/edit"
          element={<ProductFormPage />}
        />

        <Route
          path="stock"
          element={<StockPage />}
        />

        <Route
          path="sales/new"
          element={<NewSalePage />}
        />

        <Route
          path="sales"
          element={<SalesPage />}
        />

        <Route
          path="sales/:saleId"
          element={<SaleDetailsPage />}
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