import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Filter, MapPin, Bed, Bath, Maximize, MoreVertical, Grid3X3, List } from "lucide-react";
import { useState } from "react";

const properties = [
  { id: 1, title: "فيلا فاخرة في حي النرجس", location: "الرياض، حي النرجس", price: "3,500,000", beds: 5, baths: 4, area: 450, type: "فيلا", status: "متاح", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=250&fit=crop" },
  { id: 2, title: "شقة مودرن في حي الروضة", location: "جدة، حي الروضة", price: "850,000", beds: 3, baths: 2, area: 180, type: "شقة", status: "محجوز", image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=250&fit=crop" },
  { id: 3, title: "أرض تجارية على الشاطئ", location: "الدمام، حي الشاطئ", price: "5,200,000", beds: 0, baths: 0, area: 1200, type: "أرض", status: "متاح", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=250&fit=crop" },
  { id: 4, title: "شقة استوديو في العليا", location: "الرياض، حي العليا", price: "420,000", beds: 1, baths: 1, area: 65, type: "شقة", status: "مباع", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=250&fit=crop" },
  { id: 5, title: "فيلا دوبلكس في الشفا", location: "الرياض، حي الشفا", price: "2,800,000", beds: 6, baths: 5, area: 520, type: "فيلا", status: "متاح", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=250&fit=crop" },
  { id: 6, title: "مكتب تجاري في الملقا", location: "الرياض، حي الملقا", price: "1,200,000", beds: 0, baths: 2, area: 200, type: "مكتب", status: "متاح", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=250&fit=crop" },
];

const statusColor: Record<string, string> = {
  "متاح": "bg-success/10 text-success border-success/20",
  "محجوز": "bg-warning/10 text-warning border-warning/20",
  "مباع": "bg-destructive/10 text-destructive border-destructive/20",
};

const Properties = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <div className="min-h-screen bg-background font-body">
      <DashboardSidebar />
      <main className="mr-64 p-6 lg:p-8 transition-all duration-300">
        <DashboardHeader />
        <div className="space-y-6">
          {/* Page Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-heading font-bold text-foreground">إدارة العقارات</h2>
              <p className="text-sm text-muted-foreground mt-1">إجمالي {properties.length} عقار</p>
            </div>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              إضافة عقار
            </Button>
          </div>

          {/* Filters Bar */}
          <div className="glass-card rounded-xl p-4 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-background border border-border rounded-lg px-3 py-2 flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input type="text" placeholder="بحث عن عقار..." className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground" />
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="w-4 h-4" />
              فلترة
            </Button>
            <div className="flex items-center border border-border rounded-lg overflow-hidden">
              <button onClick={() => setViewMode("grid")} className={`p-2 ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground"}`}>
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button onClick={() => setViewMode("list")} className={`p-2 ${viewMode === "list" ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground"}`}>
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Properties Grid */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {properties.map((prop) => (
                <div key={prop.id} className="glass-card rounded-xl overflow-hidden group cursor-pointer hover:shadow-md transition-shadow">
                  <div className="relative h-48 overflow-hidden">
                    <img src={prop.image} alt={prop.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${statusColor[prop.status]}`}>{prop.status}</span>
                      <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-card/80 backdrop-blur-sm text-foreground">{prop.type}</span>
                    </div>
                    <button className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-card/80 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-foreground">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-4">
                    <h4 className="font-heading font-semibold text-foreground mb-1">{prop.title}</h4>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{prop.location}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                      {prop.beds > 0 && <div className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" /><span>{prop.beds} غرف</span></div>}
                      {prop.baths > 0 && <div className="flex items-center gap-1"><Bath className="w-3.5 h-3.5" /><span>{prop.baths} حمام</span></div>}
                      <div className="flex items-center gap-1"><Maximize className="w-3.5 h-3.5" /><span>{prop.area} م²</span></div>
                    </div>
                    <p className="text-lg font-heading font-bold text-primary">{prop.price} <span className="text-sm font-normal text-muted-foreground">ر.س</span></p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card rounded-xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-right py-3 px-4 text-muted-foreground font-medium">العقار</th>
                    <th className="text-right py-3 px-4 text-muted-foreground font-medium">الموقع</th>
                    <th className="text-right py-3 px-4 text-muted-foreground font-medium">النوع</th>
                    <th className="text-right py-3 px-4 text-muted-foreground font-medium">السعر</th>
                    <th className="text-right py-3 px-4 text-muted-foreground font-medium">الحالة</th>
                    <th className="text-right py-3 px-4 text-muted-foreground font-medium">المساحة</th>
                  </tr>
                </thead>
                <tbody>
                  {properties.map((prop) => (
                    <tr key={prop.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors cursor-pointer">
                      <td className="py-3 px-4 font-medium text-foreground">{prop.title}</td>
                      <td className="py-3 px-4 text-muted-foreground">{prop.location}</td>
                      <td className="py-3 px-4 text-muted-foreground">{prop.type}</td>
                      <td className="py-3 px-4 font-heading font-semibold text-primary">{prop.price} ر.س</td>
                      <td className="py-3 px-4"><span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusColor[prop.status]}`}>{prop.status}</span></td>
                      <td className="py-3 px-4 text-muted-foreground">{prop.area} م²</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Properties;
