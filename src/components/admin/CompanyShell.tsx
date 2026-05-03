import { ReactNode } from "react";
import { Navigate, useParams } from "react-router-dom";
import { useCompanies } from "@/contexts/CompaniesContext";
import CompanySidebar from "./CompanySidebar";
import CompanyHeader from "./CompanyHeader";

const CompanyShell = ({ children, subtitle }: { children: ReactNode; subtitle?: string }) => {
  const { companyId = "" } = useParams();
  const { getCompany } = useCompanies();
  if (!getCompany(companyId)) return <Navigate to="/admin" replace />;
  return (
    <div className="min-h-screen bg-background font-body">
      <CompanySidebar />
      <main className="mr-64 p-6 lg:p-8 transition-all duration-300">
        <CompanyHeader subtitle={subtitle} />
        {children}
      </main>
    </div>
  );
};

export default CompanyShell;
