import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import WelcomePage from "./pages/WelcomePage";
import {
  AboutPage,
  BlogPage,
  FaqPage,
  LocationPage,
  ServicesPage,
} from "./pages/InfoPages";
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
        <div className="flex min-h-screen flex-col bg-[#F8FAFB] text-[#1A252C] dark:bg-slate-950 dark:text-slate-100">
          <Navbar />
          <main className="flex-1">
          <Routes>
            <Route path="/" element={<WelcomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Auth-Gated Info Pages */}
            <Route
              path="/services"
              element={
                <ProtectedRoute>
                  <ServicesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/location"
              element={
                <ProtectedRoute>
                  <LocationPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/faq"
              element={
                <ProtectedRoute>
                  <FaqPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/blog"
              element={
                <ProtectedRoute>
                  <BlogPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/about"
              element={
                <ProtectedRoute>
                  <AboutPage />
                </ProtectedRoute>
              }
            />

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
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
