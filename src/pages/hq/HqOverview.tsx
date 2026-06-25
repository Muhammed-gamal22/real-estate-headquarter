import { useNavigate } from "react-router-dom";
import { useCompanies } from "@/contexts/CompaniesContext";
import { useHq } from "@/contexts/HqContext";
import { Button } from "@/components/ui/button";
import { Building2, DollarSign, LifeBuoy, TrendingUp, ArrowUpRight, AlertCircle, BarChart3, PieChartIcon } from "lucide-react";
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import HeaderCard from "@/components/HeaderCard";
import { useQuery } from "@tanstack/react-query";
import { getData } from "@/services/services";
import CustomLoader from "@/customs/CustomLoader";
import EmptyBox from "@/customs/EmptyBox";

const HqOverview = () => {
  const navigate = useNavigate();
  const { companies, data } = useCompanies();
  const { invoices, tickets, plans } = useHq();
  const {data: staticsRes,isPending} = useQuery({
    queryKey: ['statics/line-chart'],
    queryFn: () => getData('/statics/line-chart')
  })
  const {data: experimentalCompaniesRes,isPending: isExperimentalCompaniesPending} = useQuery({
    queryKey: ['statics/experimental-companies'],
    queryFn: () => getData('/statics/experimental-companies')
  })

  const {data: donateChartsRes,isPending: isDonateChartsPending} = useQuery({
    queryKey: ['statics/donate-charts'],
    queryFn: () => getData('/statics/donate-charts')
  })
  const {data: dashboardKpiRes} = useQuery({
    queryKey: ['statics/dashboard-kpi'],
    queryFn: () => getData('/statics/dashboard-kpi')
  })
  const {data: latestCompaniesRes,isPending: isLatestCompaniesPending} = useQuery({
    queryKey: ['statics/latest-companies'],
    queryFn: () => getData('/statics/latest-companies')
  })

  const {data: unpaidInvoicesRes} = useQuery({
    queryKey: ['statics/unpaid-invoices'],
    queryFn: () => getData('/statics/unpaid-invoices')
  })

  const unpaidInvoices = unpaidInvoicesRes?.unpaidInvoices || []

  
  const revenueTrend = staticsRes?.data?.chartStatics || []
  const donateCharts = donateChartsRes?.packages || []
  const stats = dashboardKpiRes?.data?.dashboardKPI || []
  const companiesCount = experimentalCompaniesRes?.companiesCount || 0
  const latestCompanies = latestCompaniesRes?.data?.companies || []
  const planDist = donateCharts.map(p => ({
    name: p.label,
    value: p.value,
  }));
  const COLORS = ["hsl(215 80% 55%)", "hsl(30 85% 55%)", "hsl(280 60% 55%)"];
  console.log('latestCompaniesRes', unpaidInvoices);

  // const stats = [
  //   { label: "الإيرادات الشهرية (MRR)", value: `${mrr.toLocaleString()} ر.س`, icon: DollarSign, 
  // grad: "stat-gradient-green", change: "+12%" },
  //   { label: "الشركات المشتركة", value: companies.length, icon: Building2, grad: "stat-gradient-blue", change: `${activeSubs} نشطة` },
  //   { label: "اشتراكات تجريبية", value: trialing, icon: TrendingUp, grad: "stat-gradient-amber", change: "تحويل محتمل" },
  //   { label: "تذاكر دعم مفتوحة", value: openTickets, icon: LifeBuoy, grad: "stat-gradient-purple", change: "تحتاج رد" },
  // ];

  return (
    <>
    <HeaderCard title="نظرة عامة على المنصة" subtitle="ملخص الأداء والإيرادات والتشغيل" action={
      <Button onClick={() => navigate("/hq/companies")} className="gap-2"><Building2 className="w-4 h-4" />إدارة الشركات</Button>
    }/>
    {<>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map(s => (
          <div key={s.title} className="glass-card flex justify-between   rounded-2xl p-5">
            <div>
            <p className="text-sm text-muted-foreground">{s.title}</p>
            <p className="text-2xl font-heading font-bold mt-1">{s.value}</p>
            </div>
            <div className="flex items-start justify-between mb-3">
              <div className={`w-11 h-11 rounded-xl ${s.title === "الإيرادات الشهرية" ? "bg-green-500" : s.title === "الشركات المشتركة" ? "bg-blue-500" : s.title === "اشتراكات تجريبية" ? "bg-amber-500" : "bg-purple-500"} flex items-center justify-center`}>
                {s.title === "الإيرادات الشهرية" ? <DollarSign className="w-5 h-5 text-primary-foreground" /> : s.title === "الشركات المشتركة" ? <Building2 className="w-5 h-5 text-primary-foreground" /> : s.title === "اشتراكات تجريبية" ? <TrendingUp className="w-5 h-5 text-primary-foreground" /> : <LifeBuoy className="w-5 h-5 text-primary-foreground" />}
              </div>
              {/* <span className="text-xs text-muted-foreground flex items-center gap-1"><ArrowUpRight className="w-3 h-3" />{s.change}</span> */}
            </div>
           
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <div className="glass-card rounded-2xl p-5 lg:col-span-2">
          <h3 className="font-heading font-semibold mb-4">تطور الإيرادات الشهرية</h3>
          <ResponsiveContainer width="100%" height={260}>
            {revenueTrend.length > 0 ? <LineChart data={revenueTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="m" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
              <Line type="monotone" dataKey="v" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>:isPending ? <CustomLoader/> : 
             revenueTrend.length === 0 ? <EmptyBox title="لا توجد بيانات" icon={<BarChart3 
              className="w-12 h-12" />} /> : null
            }
          </ResponsiveContainer>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <h3 className="font-heading font-semibold mb-4">توزيع الباقات</h3>
          <ResponsiveContainer width="100%" height={260}>
            {planDist.length > 0 ? <PieChart>
              <Pie data={planDist} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {planDist.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart> : isDonateChartsPending ? <CustomLoader/> : 
             planDist.length === 0 ? <EmptyBox title="لا توجد بيانات" icon={<PieChartIcon 
              className="w-12 h-12" />} /> : null}
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="glass-card rounded-2xl p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-semibold">آخر الشركات المنضمة</h3>
            <Button variant="ghost" size="sm" onClick={() => navigate("/hq/companies")}>عرض الكل</Button>
          </div>
          <div className="space-y-2">
            { latestCompanies.length > 0 ? 
            latestCompanies?.map(c => (
              <div key={c.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg stat-gradient-blue flex items-center justify-center text-primary-foreground font-bold">
                    {c.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.email}</p>
                  </div>
                </div>
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">{new Date(c.renewal_date).toLocaleDateString('ar-EG')}</p>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-muted">{c.package_name}</span>
                </div>
              </div>
            )) : isLatestCompaniesPending ? <CustomLoader/> : 
             latestCompanies.length === 0 ?
            <EmptyBox 
            title="لا توجد بيانات" 
            icon={<Building2 className="w-12 h-12" />

            } /> : null}
          </div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-warning" />
            <h3 className="font-heading font-semibold">تنبيهات تشغيلية</h3>
          </div>
          <ul className="space-y-3 text-sm">
            <li className="p-3 rounded-lg bg-warning/10 border border-warning/20">
              <p className="font-medium">فواتير متأخرة</p>
              <p className="text-xs text-muted-foreground mt-1">إجمالى {  unpaidInvoices?.toLocaleString() ?? 0} ر.س تحتاج متابعة.</p>
            </li>
            <li className="p-3 rounded-lg bg-info/10 border border-info/20">
              <p className="font-medium">{companiesCount } شركات فى تجربة</p>
              <p className="text-xs text-muted-foreground mt-1">فرصة لتحويلهم إلى مشتركين.</p>
            </li>
            {/* <li className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
              <p className="font-medium">{openTickets} تذكرة دعم</p>
              <p className="text-xs text-muted-foreground mt-1">تنتظر الرد من فريق الدعم.</p>
            </li> */}
          </ul>
        </div>
      </div>
      </>}
    </>
  );
};

export default HqOverview;
