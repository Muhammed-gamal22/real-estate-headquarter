import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, TrendingDown, DollarSign, Building2, Users, Target } from "lucide-react";

const salesData = [
  { month: "يناير", sales: 12, revenue: 4500000 },
  { month: "فبراير", sales: 19, revenue: 7200000 },
  { month: "مارس", sales: 15, revenue: 5800000 },
  { month: "أبريل", sales: 22, revenue: 8900000 },
  { month: "مايو", sales: 28, revenue: 11200000 },
  { month: "يونيو", sales: 18, revenue: 7500000 },
  { month: "يوليو", sales: 25, revenue: 10100000 },
  { month: "أغسطس", sales: 30, revenue: 12500000 },
  { month: "سبتمبر", sales: 20, revenue: 8200000 },
  { month: "أكتوبر", sales: 35, revenue: 14000000 },
  { month: "نوفمبر", sales: 28, revenue: 11500000 },
  { month: "ديسمبر", sales: 32, revenue: 13200000 },
];

const propertyTypeData = [
  { name: "شقق", value: 45, color: "hsl(215, 80%, 52%)" },
  { name: "فلل", value: 25, color: "hsl(30, 85%, 55%)" },
  { name: "أراضي", value: 15, color: "hsl(152, 60%, 42%)" },
  { name: "مكاتب", value: 10, color: "hsl(280, 60%, 55%)" },
  { name: "أخرى", value: 5, color: "hsl(0, 72%, 51%)" },
];

const agentPerformance = [
  { name: "خالد الغامدي", deals: 15, revenue: "5,200,000" },
  { name: "سارة العتيبي", deals: 12, revenue: "4,800,000" },
  { name: "نورة السلمان", deals: 10, revenue: "3,900,000" },
  { name: "مريم الدوسري", deals: 8, revenue: "3,100,000" },
  { name: "فهد الحربي", deals: 6, revenue: "2,500,000" },
];

const stats = [
  { label: "إجمالي الإيرادات", value: "114.6M", change: "+18%", trend: "up", icon: DollarSign, gradient: "stat-gradient-green" },
  { label: "الصفقات المغلقة", value: "284", change: "+24%", trend: "up", icon: Target, gradient: "stat-gradient-blue" },
  { label: "متوسط سعر الصفقة", value: "403K", change: "-3%", trend: "down", icon: Building2, gradient: "stat-gradient-amber" },
  { label: "عملاء جدد", value: "156", change: "+31%", trend: "up", icon: Users, gradient: "stat-gradient-purple" },
];

const Reports = () => {
  return (
    <div className="min-h-screen bg-background font-body">
      <DashboardSidebar />
      <main className="mr-64 p-6 lg:p-8 transition-all duration-300">
        <DashboardHeader />
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-heading font-bold text-foreground">التقارير والتحليلات</h2>
            <p className="text-sm text-muted-foreground mt-1">نظرة شاملة على أداء المنصة</p>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map(stat => (
              <div key={stat.label} className="glass-card rounded-xl p-5">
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
                  {stat.trend === "up" ? <TrendingUp className="w-4 h-4 text-success" /> : <TrendingDown className="w-4 h-4 text-destructive" />}
                  <span className={`text-sm font-medium ${stat.trend === "up" ? "text-success" : "text-destructive"}`}>{stat.change}</span>
                  <span className="text-xs text-muted-foreground">من العام الماضي</span>
                </div>
              </div>
            ))}
          </div>

          <Tabs defaultValue="sales" dir="rtl">
            <TabsList>
              <TabsTrigger value="sales">المبيعات</TabsTrigger>
              <TabsTrigger value="properties">العقارات</TabsTrigger>
              <TabsTrigger value="agents">الوكلاء</TabsTrigger>
            </TabsList>

            <TabsContent value="sales">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="glass-card rounded-xl p-5">
                  <h3 className="font-heading font-semibold text-foreground mb-4">المبيعات الشهرية</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="sales" fill="hsl(215, 80%, 52%)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="glass-card rounded-xl p-5">
                  <h3 className="font-heading font-semibold text-foreground mb-4">الإيرادات الشهرية (ر.س)</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="revenue" stroke="hsl(152, 60%, 42%)" strokeWidth={2} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="properties">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="glass-card rounded-xl p-5">
                  <h3 className="font-heading font-semibold text-foreground mb-4">توزيع أنواع العقارات</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie data={propertyTypeData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                        {propertyTypeData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="glass-card rounded-xl p-5">
                  <h3 className="font-heading font-semibold text-foreground mb-4">إحصائيات العقارات</h3>
                  <div className="space-y-4 mt-6">
                    {propertyTypeData.map(type => (
                      <div key={type.name} className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: type.color }} />
                        <span className="text-sm text-foreground flex-1">{type.name}</span>
                        <span className="text-sm font-heading font-bold text-foreground">{type.value}%</span>
                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${type.value}%`, backgroundColor: type.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="agents">
              <div className="glass-card rounded-xl p-5">
                <h3 className="font-heading font-semibold text-foreground mb-4">أداء الوكلاء</h3>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-right py-3 px-4 text-muted-foreground font-medium">#</th>
                      <th className="text-right py-3 px-4 text-muted-foreground font-medium">الوكيل</th>
                      <th className="text-right py-3 px-4 text-muted-foreground font-medium">الصفقات</th>
                      <th className="text-right py-3 px-4 text-muted-foreground font-medium">الإيرادات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {agentPerformance.map((agent, i) => (
                      <tr key={agent.name} className="border-b border-border/50 hover:bg-muted/50">
                        <td className="py-3 px-4 font-heading font-bold text-muted-foreground">{i + 1}</td>
                        <td className="py-3 px-4 font-medium text-foreground">{agent.name}</td>
                        <td className="py-3 px-4 text-foreground">{agent.deals}</td>
                        <td className="py-3 px-4 font-heading font-semibold text-primary">{agent.revenue} ر.س</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Reports;
