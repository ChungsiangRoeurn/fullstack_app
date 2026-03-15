import { Route, Routes } from "react-router-dom";
import Home from "../pages/storefront/Home";
import Products from "../pages/storefront/Product";
import StorefrontLayout from "../layouts/StorefrontLayout";
import About from "../pages/storefront/About";
import ContactUs from "../pages/storefront/Contact-us";
import Cart from "../pages/storefront/Cart";
import Wishlist from "../pages/storefront/Wishlist";
import LoginPage from "../pages/auth/Login";
import SignUpPage from "../pages/auth/SignUp";
import NotFound from "../components/storefront/404-front";

export default function StorefrontRoutes() {
  return (
    <Routes>
      <Route element={<StorefrontLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactUs />} />

        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/sign-up" element={<SignUpPage />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
