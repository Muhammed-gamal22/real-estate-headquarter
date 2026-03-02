import { Building2, Users, Home, FolderKanban, TrendingUp, TrendingDown } from "lucide-react";

const stats = [
  {
    label: "إجمالي العقارات",
    value: "1,248",
    change: "+12%",
    trend: "up" as const,
    icon: Building2,
    gradient: "stat-gradient-blue",
  },
  {
    label: "العملاء المحتملين",
    value: "364",
    change: "+28%",
    trend: "up" as const,
    icon: Users,
    gradient: "stat-gradient-amber",
  },
  {
    label: "الوحدات المباعة",
    value: "89",
    change: "+5%",
    trend: "up" as const,
    icon: Home,
    gradient: "stat-gradient-green",
  },
  {
    label: "المشاريع النشطة",
    value: "23",
    change: "-2%",
    trend: "down" as const,
    icon: FolderKanban,
    gradient: "stat-gradient-purple",
  },
];

const StatsGrid = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className="glass-card rounded-xl p-5 animate-fade-in"
          style={{ animationDelay: `${i * 100}ms` }}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-3xl font-heading font-bold text-foreground">{stat.value}</p>
            </div>
            <div className={`w-12 h-12 rounded-xl ${stat.gradient} flex items-center justify-center`}>
              <stat.icon className="w-6 h-6 text-primary-foreground" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-3">
            {stat.trend === "up" ? (
              <TrendingUp className="w-4 h-4 text-success" />
            ) : (
              <TrendingDown className="w-4 h-4 text-destructive" />
            )}
            <span className={`text-sm font-medium ${stat.trend === "up" ? "text-success" : "text-destructive"}`}>
              {stat.change}
            </span>
            <span className="text-xs text-muted-foreground">من الشهر الماضي</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsGrid;
