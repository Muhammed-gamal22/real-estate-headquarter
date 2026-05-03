import { Bell, Search } from "lucide-react";
import { useParams } from "react-router-dom";
import { useCompanies } from "@/contexts/CompaniesContext";

const CompanyHeader = ({ subtitle }: { subtitle?: string }) => {
  const { companyId = "" } = useParams();
  const { getCompany } = useCompanies();
  const company = getCompany(companyId);

  return (
    <header className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-2xl font-heading font-bold text-foreground">{company?.name ?? "الشركة"}</h1>
        <p className="text-muted-foreground text-sm mt-1">{subtitle ?? `الباقة: ${company?.plan ?? "-"} • الحالة: ${company?.subscriptionStatus ?? "-"}`}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 bg-card border border-border rounded-xl px-4 py-2.5">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input type="text" placeholder="بحث..." className="bg-transparent text-sm outline-none w-40 placeholder:text-muted-foreground" />
        </div>
        <button className="relative w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center hover:bg-muted">
          <Bell className="w-5 h-5 text-muted-foreground" />
        </button>
        <div className="flex items-center gap-2 bg-card border border-border rounded-xl px-3 py-2">
          <div className="w-8 h-8 rounded-lg stat-gradient-blue flex items-center justify-center text-primary-foreground font-heading font-bold text-sm">
            {company?.name?.charAt(0) ?? "?"}
          </div>
          <div className="hidden sm:block text-right">
            <p className="text-sm font-medium text-foreground leading-tight">{company?.name ?? "-"}</p>
            <p className="text-[11px] text-muted-foreground">{company?.email ?? ""}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default CompanyHeader;
