import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import Layout from "@/components/Layout";
import DashboardLayout from "@/components/DashboardLayout";
import ProtectedRoute from "@/components/ProtectedRoute";
import ScrollToTop from "@/components/ScrollToTop";

import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import ServicesPage from "@/pages/ServicesPage";
import IndustriesPage from "@/pages/IndustriesPage";
import ContactPage from "@/pages/ContactPage";
import RequestQuotePage from "@/pages/RequestQuotePage";
import LoginPage from "@/pages/LoginPage";
import NotFound from "./pages/NotFound";

import AccountingServicesPage from "@/pages/services/AccountingServicesPage";
import ParalegalServicesPage from "@/pages/services/ParalegalServicesPage";

import RealEstatePage from "@/pages/industries/RealEstatePage";
import SmallBusinessPage from "@/pages/industries/SmallBusinessPage";
import CorporatesPage from "@/pages/industries/CorporatesPage";
import IndividualsPage from "@/pages/industries/IndividualsPage";

import OverviewPage from "@/pages/dashboard/OverviewPage";
import MyServicesPage from "@/pages/dashboard/MyServicesPage";
import DocumentsPage from "@/pages/dashboard/DocumentsPage";
import ReportsPage from "@/pages/dashboard/ReportsPage";
import ProfilePage from "@/pages/dashboard/ProfilePage";
import SettingsPage from "@/pages/dashboard/SettingsPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <ScrollToTop />
          <Routes>
            {/* Public website */}
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/accounting" element={<AccountingServicesPage />} />
              <Route path="/services/paralegal" element={<ParalegalServicesPage />} />
              <Route path="/industries" element={<IndustriesPage />} />
              <Route path="/industries/real-estate" element={<RealEstatePage />} />
              <Route path="/industries/small-business" element={<SmallBusinessPage />} />
              <Route path="/industries/corporates" element={<CorporatesPage />} />
              <Route path="/industries/individuals" element={<IndividualsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/request-quote" element={<RequestQuotePage />} />
              <Route path="/login" element={<LoginPage />} />
            </Route>

            {/* Protected dashboard */}
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<OverviewPage />} />
                <Route path="services" element={<MyServicesPage />} />
                <Route path="documents" element={<DocumentsPage />} />
                <Route path="reports" element={<ReportsPage />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="settings" element={<SettingsPage />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
