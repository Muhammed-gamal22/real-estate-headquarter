import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CompaniesProvider } from "@/contexts/CompaniesContext";

// Public site
import Home from "./pages/site/Home";
import PropertiesList from "./pages/site/PropertiesList";
import PropertyDetail from "./pages/site/PropertyDetail";
import ProjectsList from "./pages/site/ProjectsList";
import ProjectDetail from "./pages/site/ProjectDetail";
import About from "./pages/site/About";
import Contact from "./pages/site/Contact";

// Admin (multi-tenant)
import SuperAdmin from "./pages/admin/SuperAdmin";
import CompanyOverview from "./pages/admin/CompanyOverview";
import CompanyProperties from "./pages/admin/CompanyProperties";
import CompanyProjects from "./pages/admin/CompanyProjects";
import CompanyUnits from "./pages/admin/CompanyUnits";
import CompanyLeads from "./pages/admin/CompanyLeads";
import CompanyUsers from "./pages/admin/CompanyUsers";
import CompanyReports from "./pages/admin/CompanyReports";
import CompanySettings from "./pages/admin/CompanySettings";

import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CompaniesProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public site */}
            <Route path="/" element={<Home />} />
            <Route path="/properties" element={<PropertiesList />} />
            <Route path="/properties/:id" element={<PropertyDetail />} />
            <Route path="/projects" element={<ProjectsList />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            {/* Super Admin */}
            <Route path="/admin" element={<SuperAdmin />} />

            {/* Company-scoped admin */}
            <Route path="/admin/:companyId" element={<CompanyOverview />} />
            <Route path="/admin/:companyId/properties" element={<CompanyProperties />} />
            <Route path="/admin/:companyId/projects" element={<CompanyProjects />} />
            <Route path="/admin/:companyId/units" element={<CompanyUnits />} />
            <Route path="/admin/:companyId/leads" element={<CompanyLeads />} />
            <Route path="/admin/:companyId/users" element={<CompanyUsers />} />
            <Route path="/admin/:companyId/reports" element={<CompanyReports />} />
            <Route path="/admin/:companyId/settings" element={<CompanySettings />} />
            <Route path="/admin/:companyId/subscription" element={<CompanySettings />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </CompaniesProvider>
  </QueryClientProvider>
);

export default App;
