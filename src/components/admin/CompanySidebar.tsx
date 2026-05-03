import {
  LayoutDashboard, Building2, Users, FolderKanban, BarChart3,
  Settings, LogOut, Home, UserCog, ChevronLeft, ArrowRight, CreditCard,
} from "lucide-react";
import { useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { useCompanies } from "@/contexts/CompaniesContext";

const items = [
  { icon: LayoutDashboard, label: "نظرة عامة", path: "" },
  { icon: Building2, label: "العقارات", path: "/properties" },
  { icon: FolderKanban, label: "المشاريع", path: "/projects" },
  { icon: Home, label: "الوحدات", path: "/units" },
  { icon: Users, label: "العملاء المحتملين", path: "/leads" },
  { icon: UserCog, label: "المستخدمين", path: "/users" },
  { icon: CreditCard, label: "الاشتراك", path: "/subscription" },
  { icon: BarChart3, label: "التقارير", path: "/reports" },
  { icon: Settings, label: "الإعدادات", path: "/settings" },
];

const CompanySidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { companyId = "" } = useParams();
  const { getCompany } = useCompanies();
  const company = getCompany(companyId);
  const base = `/admin/${companyId}`;

  return (
    <aside className={`fixed top-0 right-0 h-screen bg-sidebar text-sidebar-foreground flex flex-col transition-all duration-300 z-50 ${collapsed ? "w-20" : "w-64"}`}>
      <div className="flex items-center gap-3 px-5 py-6 border-b border-sidebar-border">
        <div className="w-10 h-10 rounded-xl stat-gradient-blue flex items-center justify-center shrink-0 cursor-pointer" onClick={() => navigate("/admin")}>
          <Building2 className="w-5 h-5 text-primary-foreground" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <h1 className="font-heading font-bold text-base text-sidebar-primary-foreground truncate">{company?.name ?? "شركة"}</h1>
            <p className="text-xs text-sidebar-muted">داشبورد الشركة</p>
          </div>
        )}
      </div>

      {!collapsed && (
        <button onClick={() => navigate("/admin")} className="mx-3 mt-3 flex items-center gap-2 text-xs text-sidebar-muted hover:text-sidebar-primary-foreground px-3 py-2 rounded-lg hover:bg-sidebar-accent transition-colors">
          <ArrowRight className="w-3.5 h-3.5" />
          العودة لإدارة الشركات
        </button>
      )}

      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {items.map((it) => {
          const path = base + it.path;
          const isActive = location.pathname === path || (it.path === "" && location.pathname === base);
          return (
            <button key={it.label} onClick={() => navigate(path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? "bg-sidebar-primary text-sidebar-primary-foreground" : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"}`}>
              <it.icon className="w-5 h-5 shrink-0" />
              {!collapsed && <span>{it.label}</span>}
            </button>
          );
        })}
      </nav>

      <button onClick={() => setCollapsed(!collapsed)} className="absolute top-7 -left-3 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md hover:scale-110 transition-transform">
        <ChevronLeft className={`w-3.5 h-3.5 transition-transform ${collapsed ? "rotate-180" : ""}`} />
      </button>

      <div className="px-3 py-4 border-t border-sidebar-border">
        <button onClick={() => navigate("/")} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors">
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && <span>الخروج</span>}
        </button>
      </div>
    </aside>
  );
};

export default CompanySidebar;
