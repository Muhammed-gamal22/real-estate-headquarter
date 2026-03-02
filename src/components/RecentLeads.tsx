import { Badge } from "@/components/ui/badge";

const leads = [
  { name: "أحمد محمد", phone: "0501234567", property: "فيلا الرياض - حي النرجس", stage: "جديد", date: "منذ ساعتين" },
  { name: "سارة العتيبي", phone: "0559876543", property: "شقة جدة - حي الروضة", stage: "متابعة", date: "منذ 5 ساعات" },
  { name: "خالد الغامدي", phone: "0541112233", property: "أرض الدمام - حي الشاطئ", stage: "تفاوض", date: "أمس" },
  { name: "نورة السلمان", phone: "0567778899", property: "شقة الرياض - حي العليا", stage: "مغلق", date: "منذ يومين" },
  { name: "فهد الحربي", phone: "0523334455", property: "فيلا مكة - حي الشوقية", stage: "جديد", date: "منذ 3 أيام" },
];

const stageColors: Record<string, string> = {
  "جديد": "bg-info/10 text-info border-info/20",
  "متابعة": "bg-warning/10 text-warning border-warning/20",
  "تفاوض": "bg-accent/10 text-accent border-accent/20",
  "مغلق": "bg-success/10 text-success border-success/20",
};

const RecentLeads = () => {
  return (
    <div className="glass-card rounded-xl p-5 animate-fade-in" style={{ animationDelay: "600ms" }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-semibold text-lg text-foreground">أحدث العملاء المحتملين</h3>
        <button className="text-sm text-primary font-medium hover:underline">عرض الكل</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-right py-3 px-2 text-muted-foreground font-medium">الاسم</th>
              <th className="text-right py-3 px-2 text-muted-foreground font-medium">الهاتف</th>
              <th className="text-right py-3 px-2 text-muted-foreground font-medium">العقار</th>
              <th className="text-right py-3 px-2 text-muted-foreground font-medium">الحالة</th>
              <th className="text-right py-3 px-2 text-muted-foreground font-medium">التاريخ</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.phone} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                <td className="py-3 px-2 font-medium text-foreground">{lead.name}</td>
                <td className="py-3 px-2 text-muted-foreground direction-ltr" dir="ltr">{lead.phone}</td>
                <td className="py-3 px-2 text-muted-foreground">{lead.property}</td>
                <td className="py-3 px-2">
                  <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium border ${stageColors[lead.stage]}`}>
                    {lead.stage}
                  </span>
                </td>
                <td className="py-3 px-2 text-muted-foreground text-xs">{lead.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentLeads;
