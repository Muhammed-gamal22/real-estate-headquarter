import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CompaniesProvider } from "@/contexts/CompaniesContext";
import { HqProvider } from "@/contexts/HqContext";
import HqOverview from "./pages/hq/HqOverview";
import HqCompanies from "./pages/hq/HqCompanies";
import HqBilling from "./pages/hq/HqBilling";
import HqPlans from "./pages/hq/HqPlans";
import HqTickets from "./pages/hq/HqTickets";
import HqAnnouncements from "./pages/hq/HqAnnouncements";
import HqActivity from "./pages/hq/HqActivity";
import HqSettings from "./pages/hq/HqSettings";
import NotFound from "./pages/NotFound";
import PagesLayoutWrapper from "./Layouts/PagesLayoutWrapper";
import PackagesDataLayout from "./Layouts/PackagesDataLayout";
import Login from "./pages/auth/login";
import { useState } from "react";
import { useTokenStore } from "./store/services/token-store";

const queryClient = new QueryClient();

const App = () => {
  const { token } = useTokenStore();
  const isAuthenticated = !!token;
 
  return(
      <QueryClientProvider client={queryClient}>
    <CompaniesProvider>
      <HqProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={isAuthenticated ? <Navigate to="/hq" /> : <Login />} />
            <Route path="/hq/*" 
            element={isAuthenticated ? <PagesLayoutWrapper /> : <Navigate to="/" />}>
                  <Route index element={<HqOverview />} />
                  <Route path="companies" element={
                    <PackagesDataLayout>
                      <HqCompanies /> 
                    </PackagesDataLayout>
                  } />
                  <Route path="billing" element={<PackagesDataLayout><HqBilling /></PackagesDataLayout>} />
                  <Route path="plans" element={<HqPlans />} />
                  {/* <Route path="tickets" element={<HqTickets />} /> */}
                  <Route path="announcements" element={<HqAnnouncements />} />
                  {/* <Route path="activity" element={<HqActivity />} /> */}
                  {/* <Route path="settings" element={<HqSettings />} /> */}
                  <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </HqProvider>
    </CompaniesProvider>
  </QueryClientProvider>
  )
}

export default App;
