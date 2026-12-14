import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

import { AuthProvider } from "./contexts/AuthContext";

const AdminLogin = lazy(() => import("./pages/admin/Login"));
const AdminDashboard = lazy(() => import("./pages/admin/Dashboard"));
const AdminPDV = lazy(() => import("./pages/admin/PDV"));
const AdminGalleries = lazy(() => import("./pages/admin/Galleries"));
const AdminUsers = lazy(() => import("./pages/admin/Users"));
const AdminClients = lazy(() => import("./pages/admin/Clients"));
const AdminBookings = lazy(() => import("./pages/admin/Bookings"));
const AdminContacts = lazy(() => import("./pages/admin/Contacts"));
const AdminSettings = lazy(() => import("./pages/admin/Settings"));

const ForgotPassword = lazy(() => import("./pages/admin/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/admin/ResetPassword"));

const ClientLogin = lazy(() => import("./pages/client/Login"));
const ClientDashboard = lazy(() => import("./pages/client/Dashboard"));

const AdminLayout = lazy(() =>
  import("./components/admin/AdminLayout").then((m) => ({ default: m.AdminLayout }))
);

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            {/* Site comum */}
            <Route path="/" element={<Index />} />

            {/* Login Admin */}
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* Recuperação de senha */}
            <Route path="/admin/forgot" element={<ForgotPassword />} />
            <Route path="/admin/reset" element={<ResetPassword />} />

            {/* Área admin protegida */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="pdv" element={<AdminPDV />} />
              <Route path="clients" element={<AdminClients />} />
              <Route path="galleries" element={<AdminGalleries />} />
              <Route path="bookings" element={<AdminBookings />} />
              <Route path="contacts" element={<AdminContacts />} />
              <Route path="settings" element={<AdminSettings />} />
              <Route path="users" element={<AdminUsers />} />
            </Route>

            {/* Cliente */}
            <Route path="/cliente/login" element={<ClientLogin />} />
            <Route path="/cliente" element={<ClientDashboard />} />

            {/* Not found */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;