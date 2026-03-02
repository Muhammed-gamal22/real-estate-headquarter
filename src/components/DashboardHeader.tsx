import { Bell, Search, ChevronDown } from "lucide-react";

const DashboardHeader = () => {
  return (
    <header className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-2xl font-heading font-bold text-foreground">مرحباً، أحمد 👋</h1>
        <p className="text-muted-foreground text-sm mt-1">إليك ملخص أداء منصتك اليوم</p>
      </div>
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-card border border-border rounded-xl px-4 py-2.5">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="بحث..."
            className="bg-transparent text-sm outline-none w-40 placeholder:text-muted-foreground"
          />
        </div>
        {/* Notifications */}
        <button className="relative w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center hover:bg-muted transition-colors">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center">
            3
          </span>
        </button>
        {/* Profile */}
        <div className="flex items-center gap-2 bg-card border border-border rounded-xl px-3 py-2 cursor-pointer hover:bg-muted transition-colors">
          <div className="w-8 h-8 rounded-lg stat-gradient-blue flex items-center justify-center text-primary-foreground font-heading font-bold text-sm">
            أ
          </div>
          <div className="hidden sm:block text-right">
            <p className="text-sm font-medium text-foreground leading-tight">أحمد محمد</p>
            <p className="text-[11px] text-muted-foreground">مدير النظام</p>
          </div>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
