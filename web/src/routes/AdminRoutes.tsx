import React from "react";
import { Routes, Route } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import Dashboard from "../pages/dashboard/Dashboard";
import AddProduct from "../pages/dashboard/AddProduct";
import Orders from "../pages/dashboard/Orders";
import Settings from "../pages/dashboard/Settings";
import Products from "../pages/dashboard/Products";
import AdminNotFound from "../components/dashboard/404-admin";

const AdminRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Admin routes inside AdminLayout */}
      <Route path="/dashboard" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="products/new" element={<AddProduct />} />
        <Route path="orders" element={<Orders />} />
        <Route path="settings" element={<Settings />} />

        {/* Catch all unknown admin paths */}
        <Route path="*" element={<AdminNotFound />} />
      </Route>
    </Routes>
  );
};

export default AdminRoutes;
