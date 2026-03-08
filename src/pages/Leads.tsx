import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Plus, Search, Filter, Phone, Mail, MoreVertical } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const leads = [
  { id: 1, name: "أحمد محمد", phone: "0501234567", email: "ahmed@email.com", property: "فيلا الرياض - حي النرجس", source: "موقع إلكتروني", stage: "جديد", date: "2024-12-01", notes: "مهتم بالفلل الفاخرة" },
  { id: 2, name: "سارة العتيبي", phone: "0559876543", email: "sara@email.com", property: "شقة جدة - حي الروضة", source: "إعلان", stage: "متابعة", date: "2024-11-28", notes: "تحتاج تمويل عقاري" },
  { id: 3, name: "خالد الغامدي", phone: "0541112233", email: "khaled@email.com", property: "أرض الدمام - حي الشاطئ", source: "تحويل", stage: "تفاوض", date: "2024-11-25", notes: "يريد خصم 5%" },
  { id: 4, name: "نورة السلمان", phone: "0567778899", email: "noura@email.com", property: "شقة الرياض - حي العليا", source: "موقع إلكتروني", stage: "مغلق", date: "2024-11-20", notes: "تم البيع بنجاح" },
  { id: 5, name: "فهد الحربي", phone: "0523334455", email: "fahad@email.com", property: "فيلا مكة - حي الشوقية", source: "معرض", stage: "جديد", date: "2024-12-02", notes: "يبحث عن فيلا للعائلة" },
  { id: 6, name: "مريم الدوسري", phone: "0538889900", email: "mariam@email.com", property: "شقة الرياض - النرجس", source: "تحويل", stage: "متابعة", date: "2024-11-30", notes: "تريد شقة 3 غرف" },
  { id: 7, name: "عبدالله القحطاني", phone: "0512345678", email: "abdullah@email.com", property: "مكتب الرياض - الملقا", source: "موقع إلكتروني", stage: "تفاوض", date: "2024-11-22", notes: "شركة ناشئة" },
  { id: 8, name: "ريم العنزي", phone: "0545556677", email: "reem@email.com", property: "فيلا الرياض - الشفا", source: "إعلان", stage: "ملغي", date: "2024-11-15", notes: "غيرت رأيها" },
];

const stageColors: Record<string, string> = {
  "جديد": "bg-info/10 text-info border-info/20",
  "متابعة": "bg-warning/10 text-warning border-warning/20",
  "تفاوض": "bg-accent/10 text-accent border-accent/20",
  "مغلق": "bg-success/10 text-success border-success/20",
  "ملغي": "bg-destructive/10 text-destructive border-destructive/20",
};

const Leads = () => {
  return (
    <div className="min-h-screen bg-background font-body">
      <DashboardSidebar />
      <main className="mr-64 p-6 lg:p-8 transition-all duration-300">
        <DashboardHeader />
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-heading font-bold text-foreground">العملاء المحتملين</h2>
              <p className="text-sm text-muted-foreground mt-1">{leads.length} عميل</p>
            </div>
            <Button className="gap-2"><Plus className="w-4 h-4" />إضافة عميل</Button>
          </div>

          {/* Pipeline Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {["جديد", "متابعة", "تفاوض", "مغلق", "ملغي"].map(stage => (
              <div key={stage} className="glass-card rounded-xl p-4 text-center">
                <p className="text-2xl font-heading font-bold text-foreground">{leads.filter(l => l.stage === stage).length}</p>
                <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium border mt-1 ${stageColors[stage]}`}>{stage}</span>
              </div>
            ))}
          </div>

          {/* Search */}
          <div className="glass-card rounded-xl p-4 flex items-center gap-3">
            <div className="flex items-center gap-2 bg-background border border-border rounded-lg px-3 py-2 flex-1">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input type="text" placeholder="بحث بالاسم أو الهاتف..." className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground" />
            </div>
            <Button variant="outline" size="sm" className="gap-2"><Filter className="w-4 h-4" />فلترة</Button>
          </div>

          {/* Leads Table */}
          <div className="glass-card rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-right py-3 px-4 text-muted-foreground font-medium">العميل</th>
                  <th className="text-right py-3 px-4 text-muted-foreground font-medium">التواصل</th>
                  <th className="text-right py-3 px-4 text-muted-foreground font-medium">العقار</th>
                  <th className="text-right py-3 px-4 text-muted-foreground font-medium">المصدر</th>
                  <th className="text-right py-3 px-4 text-muted-foreground font-medium">المرحلة</th>
                  <th className="text-right py-3 px-4 text-muted-foreground font-medium">التاريخ</th>
                  <th className="text-right py-3 px-4 text-muted-foreground font-medium">إجراء</th>
                </tr>
              </thead>
              <tbody>
                {leads.map(lead => (
                  <tr key={lead.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg stat-gradient-blue flex items-center justify-center text-primary-foreground font-heading font-bold text-sm">
                          {lead.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{lead.name}</p>
                          <p className="text-xs text-muted-foreground">{lead.notes}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <button className="w-7 h-7 rounded-lg bg-success/10 flex items-center justify-center text-success hover:bg-success/20"><Phone className="w-3.5 h-3.5" /></button>
                        <button className="w-7 h-7 rounded-lg bg-info/10 flex items-center justify-center text-info hover:bg-info/20"><Mail className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{lead.property}</td>
                    <td className="py-3 px-4 text-muted-foreground">{lead.source}</td>
                    <td className="py-3 px-4"><span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${stageColors[lead.stage]}`}>{lead.stage}</span></td>
                    <td className="py-3 px-4 text-muted-foreground text-xs">{lead.date}</td>
                    <td className="py-3 px-4"><button className="text-muted-foreground hover:text-foreground"><MoreVertical className="w-4 h-4" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Leads;
