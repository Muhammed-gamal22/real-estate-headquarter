import { useParams } from "react-router-dom";
import CompanyShell from "@/components/admin/CompanyShell";
import { useCompanies } from "@/contexts/CompaniesContext";
import { Building2, Home, FolderKanban, Users, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const fmt = (n: number) => new Intl.NumberFormat("ar-SA").format(n);

const CompanyOverview = () => {
  const { companyId = "" } = useParams();
  const { getData } = useCompanies();
  const d = getData(companyId);

  const stats = [
    { label: "العقارات", value: d.properties.length, icon: Building2, grad: "stat-gradient-blue" },
    { label: "المشاريع", value: d.projects.length, icon: FolderKanban, grad: "stat-gradient-purple" },
    { label: "الوحدات", value: d.units.length, icon: Home, grad: "stat-gradient-green" },
    { label: "العملاء", value: d.leads.length, icon: Users, grad: "stat-gradient-amber" },
  ];

  const stagesData = ["جديد", "متابعة", "تفاوض", "مغلق"].map(s => ({
    name: s, عدد: d.leads.filter(l => l.stage === s).length,
  }));

  const propTypes = Array.from(new Set(d.properties.map(p => p.type)));
  const pieData = propTypes.map(t => ({ name: t, value: d.properties.filter(p => p.type === t).length }));
  const COLORS = ["hsl(215,80%,52%)", "hsl(30,85%,55%)", "hsl(152,60%,42%)", "hsl(280,60%,55%)", "hsl(0,72%,51%)"];

  const totalRevenue = d.units.filter(u => u.status === "مباع").reduce((s, u) => s + u.price, 0);

  return (
    <CompanyShell>
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s) => (
            <div key={s.label} className="glass-card rounded-xl p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                  <p className="text-3xl font-heading font-bold mt-1">{s.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl ${s.grad} flex items-center justify-center`}><s.icon className="w-6 h-6 text-primary-foreground" /></div>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-xl p-5">
          <div className="flex items-center gap-2 mb-1"><TrendingUp className="w-4 h-4 text-success" /><p className="text-sm text-muted-foreground">إجمالى الإيرادات (المبيعات المكتملة)</p></div>
          <p className="text-3xl font-heading font-bold text-primary">{fmt(totalRevenue)} <span className="text-sm font-normal text-muted-foreground">ر.س</span></p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 glass-card rounded-xl p-5">
            <h3 className="font-heading font-semibold text-lg mb-4">العملاء حسب المرحلة</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={stagesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontFamily: "Tajawal" }} />
                <YAxis />
                <Tooltip contentStyle={{ fontFamily: "Tajawal", borderRadius: 12 }} />
                <Bar dataKey="عدد" fill="hsl(215,80%,52%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="glass-card rounded-xl p-5">
            <h3 className="font-heading font-semibold text-lg mb-4">أنواع العقارات</h3>
            {pieData.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-12">لا توجد عقارات بعد</p>
            ) : (
              <>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" stroke="none">
                      {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip contentStyle={{ fontFamily: "Tajawal", borderRadius: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {pieData.map((it, i) => (
                    <div key={it.name} className="flex items-center gap-2 text-sm">
                      <div className="w-3 h-3 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                      <span className="text-muted-foreground">{it.name}</span>
                      <span className="font-semibold mr-auto">{it.value}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </CompanyShell>
  );
};

export default CompanyOverview;
