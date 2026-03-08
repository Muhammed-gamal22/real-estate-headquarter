import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Plus, Search, Filter, Home, Bed, Bath, Maximize } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const units = [
  { id: "U-001", name: "وحدة A-101", project: "واحة النرجس", floor: 1, type: "شقة", beds: 3, baths: 2, area: 165, price: "750,000", status: "متاح" },
  { id: "U-002", name: "وحدة A-102", project: "واحة النرجس", floor: 1, type: "شقة", beds: 2, baths: 1, area: 120, price: "520,000", status: "محجوز" },
  { id: "U-003", name: "وحدة B-201", project: "أبراج الروضة", floor: 2, type: "شقة", beds: 4, baths: 3, area: 220, price: "980,000", status: "مباع" },
  { id: "U-004", name: "فيلا V-01", project: "فلل الياسمين", floor: 0, type: "فيلا", beds: 5, baths: 4, area: 400, price: "2,500,000", status: "متاح" },
  { id: "U-005", name: "وحدة C-301", project: "أبراج الروضة", floor: 3, type: "شقة", beds: 3, baths: 2, area: 185, price: "850,000", status: "متاح" },
  { id: "U-006", name: "مكتب M-101", project: "مجمع الشاطئ", floor: 1, type: "مكتب", beds: 0, baths: 1, area: 80, price: "450,000", status: "محجوز" },
  { id: "U-007", name: "وحدة A-201", project: "واحة النرجس", floor: 2, type: "شقة", beds: 3, baths: 2, area: 170, price: "780,000", status: "متاح" },
  { id: "U-008", name: "فيلا V-02", project: "فلل الياسمين", floor: 0, type: "فيلا", beds: 6, baths: 5, area: 500, price: "3,200,000", status: "مباع" },
];

const statusColor: Record<string, string> = {
  "متاح": "bg-success/10 text-success border-success/20",
  "محجوز": "bg-warning/10 text-warning border-warning/20",
  "مباع": "bg-destructive/10 text-destructive border-destructive/20",
};

const Units = () => {
  return (
    <div className="min-h-screen bg-background font-body">
      <DashboardSidebar />
      <main className="mr-64 p-6 lg:p-8 transition-all duration-300">
        <DashboardHeader />
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-heading font-bold text-foreground">إدارة الوحدات</h2>
              <p className="text-sm text-muted-foreground mt-1">{units.length} وحدة</p>
            </div>
            <Button className="gap-2"><Plus className="w-4 h-4" />إضافة وحدة</Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            {[
              { label: "إجمالي الوحدات", value: units.length, color: "text-foreground" },
              { label: "متاحة", value: units.filter(u => u.status === "متاح").length, color: "text-success" },
              { label: "محجوزة", value: units.filter(u => u.status === "محجوز").length, color: "text-warning" },
              { label: "مباعة", value: units.filter(u => u.status === "مباع").length, color: "text-destructive" },
            ].map(s => (
              <div key={s.label} className="glass-card rounded-xl p-4 text-center">
                <p className={`text-2xl font-heading font-bold ${s.color}`}>{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>

          <Tabs defaultValue="all" dir="rtl">
            <TabsList>
              <TabsTrigger value="all">الكل</TabsTrigger>
              <TabsTrigger value="available">متاح</TabsTrigger>
              <TabsTrigger value="reserved">محجوز</TabsTrigger>
              <TabsTrigger value="sold">مباع</TabsTrigger>
            </TabsList>
            {["all", "available", "reserved", "sold"].map(tab => (
              <TabsContent key={tab} value={tab}>
                <div className="glass-card rounded-xl overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border bg-muted/30">
                        <th className="text-right py-3 px-4 text-muted-foreground font-medium">رقم الوحدة</th>
                        <th className="text-right py-3 px-4 text-muted-foreground font-medium">الاسم</th>
                        <th className="text-right py-3 px-4 text-muted-foreground font-medium">المشروع</th>
                        <th className="text-right py-3 px-4 text-muted-foreground font-medium">النوع</th>
                        <th className="text-right py-3 px-4 text-muted-foreground font-medium">المساحة</th>
                        <th className="text-right py-3 px-4 text-muted-foreground font-medium">السعر</th>
                        <th className="text-right py-3 px-4 text-muted-foreground font-medium">الحالة</th>
                      </tr>
                    </thead>
                    <tbody>
                      {units
                        .filter(u => tab === "all" || (tab === "available" && u.status === "متاح") || (tab === "reserved" && u.status === "محجوز") || (tab === "sold" && u.status === "مباع"))
                        .map(unit => (
                        <tr key={unit.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors cursor-pointer">
                          <td className="py-3 px-4 font-mono text-muted-foreground">{unit.id}</td>
                          <td className="py-3 px-4 font-medium text-foreground">{unit.name}</td>
                          <td className="py-3 px-4 text-muted-foreground">{unit.project}</td>
                          <td className="py-3 px-4 text-muted-foreground">{unit.type}</td>
                          <td className="py-3 px-4 text-muted-foreground">{unit.area} م²</td>
                          <td className="py-3 px-4 font-heading font-semibold text-primary">{unit.price} ر.س</td>
                          <td className="py-3 px-4"><span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusColor[unit.status]}`}>{unit.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Units;
