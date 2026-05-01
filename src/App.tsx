import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Public site
import Home from "./pages/site/Home";
import PropertiesList from "./pages/site/PropertiesList";
import PropertyDetail from "./pages/site/PropertyDetail";
import ProjectsList from "./pages/site/ProjectsList";
import ProjectDetail from "./pages/site/ProjectDetail";
import About from "./pages/site/About";
import Contact from "./pages/site/Contact";

// Admin dashboard
import AdminDashboard from "./pages/Index";
import AdminProperties from "./pages/Properties";
import AdminProjects from "./pages/Projects";
import Units from "./pages/Units";
import Leads from "./pages/Leads";
import UsersPage from "./pages/UsersPage";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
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

          {/* Admin */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/properties" element={<AdminProperties />} />
          <Route path="/admin/projects" element={<AdminProjects />} />
          <Route path="/admin/units" element={<Units />} />
          <Route path="/admin/leads" element={<Leads />} />
          <Route path="/admin/users" element={<UsersPage />} />
          <Route path="/admin/reports" element={<Reports />} />
          <Route path="/admin/settings" element={<Settings />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
