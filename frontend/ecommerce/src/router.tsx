import { BrowserRouter, Routes, Route } from "react-router-dom";
import RegisterView from "./pages/auth/RegisterView";
import LoginView from "./pages/auth/LoginView";
import AuthLayout from "./layouts/AuthLayout";
import HeaderLayout from "./layouts/HeaderLayout";
import ProductsView from "./pages/products/ProductsView";
import OrdersView from "./pages/orders/OrdersView";
import ProductDetail from "./pages/products/ProductDetail";
import Cart from "./pages/products/CartView";
import OrderDetails from "./pages/orders/OrderDetails";
import ProductForm from "./pages/products/ProductForm";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/" element={<LoginView />} />
          <Route path="auth/register" element={<RegisterView />} />
        </Route>
        <Route element={<HeaderLayout />}>
          <Route path="products" element={<ProductsView />} />
          <Route path="products/:id" element={<ProductDetail />} />
          <Route path="products/product" element={<ProductForm />} />
          <Route path="cart" element={<Cart />} />
          <Route path="orders" element={<OrdersView />} />
          <Route path="orders/:id" element={<OrderDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
