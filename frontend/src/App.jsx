import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import WelcomePage from "./pages/WelcomePage";
import ChefDashboardPage from "./pages/chef/ChefDashboardPage";
import ChefMenuManagePage from "./pages/chef/ChefMenuManagePage";
import ChefMenuPage from "./pages/customer/ChefMenuPage";
import CheckoutPage from "./pages/customer/CheckoutPage";
import ExploreChefsPage from "./pages/customer/ExploreChefsPage";
import MyOrdersPage from "./pages/customer/MyOrdersPage";
import WalletPage from "./pages/customer/WalletPage";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-[#FAF7F2] text-[#1F2421] dark:bg-[#121513] dark:text-[#FAF7F2]">
          <Navbar />
          <Routes>
            <Route path="/" element={<WelcomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Customer Routes */}
            <Route
              path="/customer"
              element={
                <ProtectedRoute allowedRoles={["CUSTOMER"]}>
                  <ExploreChefsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/customer/chefs/:id"
              element={
                <ProtectedRoute allowedRoles={["CUSTOMER"]}>
                  <ChefMenuPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/customer/checkout"
              element={
                <ProtectedRoute allowedRoles={["CUSTOMER"]}>
                  <CheckoutPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/customer/orders"
              element={
                <ProtectedRoute allowedRoles={["CUSTOMER"]}>
                  <MyOrdersPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/customer/wallet"
              element={
                <ProtectedRoute allowedRoles={["CUSTOMER"]}>
                  <WalletPage />
                </ProtectedRoute>
              }
            />

            {/* Home-Chef Routes */}
            <Route
              path="/chef"
              element={
                <ProtectedRoute allowedRoles={["HOME_CHEF"]}>
                  <ChefDashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/chef/menu"
              element={
                <ProtectedRoute allowedRoles={["HOME_CHEF"]}>
                  <ChefMenuManagePage />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
