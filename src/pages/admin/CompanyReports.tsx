import { useParams } from "react-router-dom";
import CompanyShell from "@/components/admin/CompanyShell";
import { useCompanies } from "@/contexts/CompaniesContext";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from "recharts";

const COLORS = ["hsl(215,80%,52%)", "hsl(30,85%,55%)", "hsl(152,60%,42%)", "hsl(280,60%,55%)", "hsl(0,72%,51%)"];

const CompanyReports = () => {
  const { companyId = "" } = useParams();
  const { getData } = useCompanies();
  const d = getData(companyId);

  const unitsByStatus = ["متاح", "محجوز", "مباع"].map(s => ({ name: s, count: d.units.filter(u => u.status === s).length }));
  const propsByType = Array.from(new Set(d.properties.map(p => p.type))).map(t => ({ name: t, value: d.properties.filter(p => p.type === t).length }));
  const leadsByStage = ["جديد", "متابعة", "تفاوض", "مغلق", "ملغي"].map(s => ({ name: s, عدد: d.leads.filter(l => l.stage === s).length }));
  const projectsProgress = d.projects.map(p => ({ name: p.name, إنجاز: p.progress }));

  return (
    <CompanyShell subtitle="تقارير الأداء">
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="glass-card rounded-xl p-5">
            <h3 className="font-heading font-semibold text-lg mb-4">توزيع الوحدات</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={unitsByStatus}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontFamily: "Tajawal" }} /><YAxis />
                <Tooltip contentStyle={{ fontFamily: "Tajawal", borderRadius: 12 }} />
                <Bar dataKey="count" fill="hsl(215,80%,52%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="glass-card rounded-xl p-5">
            <h3 className="font-heading font-semibold text-lg mb-4">أنواع العقارات</h3>
            {propsByType.length === 0 ? <p className="text-muted-foreground text-center py-12">لا توجد بيانات</p> : (
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={propsByType} cx="50%" cy="50%" outerRadius={90} dataKey="value" label>
                    {propsByType.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ fontFamily: "Tajawal", borderRadius: 12 }} /><Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
          <div className="glass-card rounded-xl p-5">
            <h3 className="font-heading font-semibold text-lg mb-4">العملاء حسب المرحلة</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={leadsByStage}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontFamily: "Tajawal" }} /><YAxis />
                <Tooltip contentStyle={{ fontFamily: "Tajawal", borderRadius: 12 }} />
                <Bar dataKey="عدد" fill="hsl(30,85%,55%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="glass-card rounded-xl p-5">
            <h3 className="font-heading font-semibold text-lg mb-4">نسب إنجاز المشاريع</h3>
            {projectsProgress.length === 0 ? <p className="text-muted-foreground text-center py-12">لا توجد مشاريع</p> : (
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={projectsProgress}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" tick={{ fontFamily: "Tajawal", fontSize: 11 }} /><YAxis domain={[0, 100]} />
                  <Tooltip contentStyle={{ fontFamily: "Tajawal", borderRadius: 12 }} />
                  <Line type="monotone" dataKey="إنجاز" stroke="hsl(152,60%,42%)" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
    </CompanyShell>
  );
};

export default CompanyReports;
