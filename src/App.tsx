import {
  Navigate,
  Route,
  Routes,
} from "react-router";
import DashboardPage from "./pages/DashboardPage";
import ProductsPage from "./pages/ProductsPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
 <Routes>
  <Route
   path="/"
   element={<Navigate to="/dashboard" replace/>}
   />
   <Route
    path="/dashboard"
    element={<DashboardPage/>}
    />
    <Route
     path="/products"
     element={<ProductsPage/>}
     />
     <Route
      path="*"
      element={<NotFoundPage/>}
      />
 </Routes>
  );
}

export default App;