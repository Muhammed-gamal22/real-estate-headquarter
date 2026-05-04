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
              <Route path="/hq" element={<HqOverview />} />
              <Route path="/hq/companies" element={<HqCompanies />} />
              <Route path="/hq/billing" element={<HqBilling />} />
              <Route path="/hq/plans" element={<HqPlans />} />
              <Route path="/hq/tickets" element={<HqTickets />} />
              <Route path="/hq/announcements" element={<HqAnnouncements />} />
              <Route path="/hq/activity" element={<HqActivity />} />
              <Route path="/hq/settings" element={<HqSettings />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </HqProvider>
    </CompaniesProvider>
  </QueryClientProvider>
);

export default App;
