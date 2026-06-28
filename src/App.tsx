import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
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

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CompaniesProvider>
      <HqProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />
            <Route path="/hq/*" 
            element={<PagesLayoutWrapper />}>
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
);

export default App;
