import { Route, Routes } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import DashboardPage from "./modul/Dashboard/DashboardPage";
import ProductsPage from "./modul/Product_Management/pages/products/ProductsPage";
import ProductCreatePage from "./modul/Product_Management/pages/products/create/ProductCreatePage";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/create" element={<ProductCreatePage />} />
      </Route>
    </Routes>
  );
}

export default App;
