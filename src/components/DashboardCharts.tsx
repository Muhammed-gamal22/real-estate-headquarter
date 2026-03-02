import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const monthlyData = [
  { name: "يناير", مبيعات: 24, عملاء: 40 },
  { name: "فبراير", مبيعات: 18, عملاء: 32 },
  { name: "مارس", مبيعات: 32, عملاء: 45 },
  { name: "أبريل", مبيعات: 27, عملاء: 38 },
  { name: "مايو", مبيعات: 40, عملاء: 55 },
  { name: "يونيو", مبيعات: 35, عملاء: 48 },
];

const pieData = [
  { name: "شقق", value: 45 },
  { name: "فيلات", value: 25 },
  { name: "تجاري", value: 18 },
  { name: "أراضي", value: 12 },
];

const COLORS = [
  "hsl(215, 80%, 52%)",
  "hsl(30, 85%, 55%)",
  "hsl(152, 60%, 42%)",
  "hsl(280, 60%, 55%)",
];

const DashboardCharts = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      {/* Bar Chart */}
      <div className="lg:col-span-2 glass-card rounded-xl p-5 animate-fade-in" style={{ animationDelay: "400ms" }}>
        <h3 className="font-heading font-semibold text-lg mb-4 text-foreground">المبيعات والعملاء الشهرية</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={monthlyData} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
            <XAxis dataKey="name" tick={{ fontSize: 12, fontFamily: "Tajawal" }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                fontFamily: "Tajawal",
                borderRadius: "0.75rem",
                border: "1px solid hsl(220, 13%, 91%)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              }}
            />
            <Bar dataKey="مبيعات" fill="hsl(215, 80%, 52%)" radius={[6, 6, 0, 0]} />
            <Bar dataKey="عملاء" fill="hsl(30, 85%, 55%)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className="glass-card rounded-xl p-5 animate-fade-in" style={{ animationDelay: "500ms" }}>
        <h3 className="font-heading font-semibold text-lg mb-4 text-foreground">أنواع العقارات</h3>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={80}
              dataKey="value"
              stroke="none"
            >
              {pieData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ fontFamily: "Tajawal", borderRadius: "0.75rem" }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {pieData.map((item, i) => (
            <div key={item.name} className="flex items-center gap-2 text-sm">
              <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: COLORS[i] }} />
              <span className="text-muted-foreground">{item.name}</span>
              <span className="font-semibold text-foreground mr-auto">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardCharts;
