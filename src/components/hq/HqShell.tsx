import { ReactNode } from "react";
import HqSidebar from "./HqSidebar";
import { Bell, Search, Crown } from "lucide-react";

const HqShell = ({ title, subtitle, action, children }: { title: string; subtitle?: string; action?: ReactNode; children: ReactNode }) => {
  return (
    <div className="min-h-screen bg-background font-body">
      <HqSidebar />
      <main className="mr-64 p-6 lg:p-8 transition-all duration-300">
        <header className="glass-card rounded-2xl p-5 mb-6 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center">
              <Crown className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-heading font-bold text-foreground">{title}</h1>
              {subtitle && <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative hidden md:block">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input placeholder="بحث سريع..." className="w-64 bg-muted/50 border border-border rounded-lg py-2 pr-10 pl-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <button className="relative w-10 h-10 rounded-lg bg-muted/60 hover:bg-muted flex items-center justify-center">
              <Bell className="w-5 h-5 text-foreground" />
              <span className="absolute top-1 left-1 w-2 h-2 rounded-full bg-destructive" />
            </button>
            {action}
          </div>
        </header>
        {children}
      </main>
    </div>
  );
};

export default HqShell;
