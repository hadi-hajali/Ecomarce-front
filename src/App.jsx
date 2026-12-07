import { Route, Routes } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import ProductListingPage from "./pages/ProductListingPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CartPage from "./pages/CartPage";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>

        <Route index element={<HomePage />} />

        <Route path="products" element={<ProductListingPage />} />

        <Route path="products/:id" element={<ProductDetailsPage />} />

        <Route path="cart" element={<CartPage />} />

      </Route>
    </Routes>
  );
}