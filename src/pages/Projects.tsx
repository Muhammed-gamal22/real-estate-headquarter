import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Plus, Calendar, MapPin, Building2, Users } from "lucide-react";

const projects = [
  { id: 1, name: "مشروع واحة النرجس", location: "الرياض، حي النرجس", units: 120, sold: 89, progress: 74, status: "قيد التنفيذ", startDate: "2024-01", endDate: "2025-06", manager: "م. خالد العمري", budget: "45,000,000" },
  { id: 2, name: "أبراج الروضة السكنية", location: "جدة، حي الروضة", units: 200, sold: 156, progress: 92, status: "قيد التنفيذ", startDate: "2023-06", endDate: "2025-03", manager: "م. سعد الحربي", budget: "120,000,000" },
  { id: 3, name: "مجمع الشاطئ التجاري", location: "الدمام، حي الشاطئ", units: 50, sold: 12, progress: 35, status: "قيد التنفيذ", startDate: "2024-08", endDate: "2026-12", manager: "م. فيصل الغامدي", budget: "80,000,000" },
  { id: 4, name: "فلل حي الياسمين", location: "الرياض، حي الياسمين", units: 30, sold: 30, progress: 100, status: "مكتمل", startDate: "2022-01", endDate: "2024-06", manager: "م. عبدالله السلمان", budget: "25,000,000" },
  { id: 5, name: "مشروع بوابة مكة", location: "مكة المكرمة، الشوقية", units: 80, sold: 5, progress: 15, status: "تخطيط", startDate: "2025-01", endDate: "2027-06", manager: "م. ناصر القحطاني", budget: "60,000,000" },
];

const statusColor: Record<string, string> = {
  "قيد التنفيذ": "bg-info/10 text-info border-info/20",
  "مكتمل": "bg-success/10 text-success border-success/20",
  "تخطيط": "bg-warning/10 text-warning border-warning/20",
  "متوقف": "bg-destructive/10 text-destructive border-destructive/20",
};

const progressColor = (val: number) => {
  if (val >= 80) return "bg-success";
  if (val >= 50) return "bg-info";
  if (val >= 25) return "bg-warning";
  return "bg-muted-foreground";
};

const Projects = () => {
  return (
    <div className="min-h-screen bg-background font-body">
      <DashboardSidebar />
      <main className="mr-64 p-6 lg:p-8 transition-all duration-300">
        <DashboardHeader />
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-heading font-bold text-foreground">إدارة المشاريع</h2>
              <p className="text-sm text-muted-foreground mt-1">{projects.length} مشاريع</p>
            </div>
            <Button className="gap-2"><Plus className="w-4 h-4" />مشروع جديد</Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="glass-card rounded-xl p-4 text-center">
              <p className="text-3xl font-heading font-bold text-foreground">{projects.length}</p>
              <p className="text-sm text-muted-foreground">إجمالي المشاريع</p>
            </div>
            <div className="glass-card rounded-xl p-4 text-center">
              <p className="text-3xl font-heading font-bold text-info">{projects.filter(p => p.status === "قيد التنفيذ").length}</p>
              <p className="text-sm text-muted-foreground">قيد التنفيذ</p>
            </div>
            <div className="glass-card rounded-xl p-4 text-center">
              <p className="text-3xl font-heading font-bold text-success">{projects.filter(p => p.status === "مكتمل").length}</p>
              <p className="text-sm text-muted-foreground">مكتملة</p>
            </div>
          </div>

          {/* Project Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {projects.map((project) => (
              <div key={project.id} className="glass-card rounded-xl p-5 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-heading font-bold text-foreground text-lg">{project.name}</h3>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm mt-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{project.location}</span>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${statusColor[project.status]}`}>{project.status}</span>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-muted/50 rounded-lg p-2 text-center">
                    <Building2 className="w-4 h-4 text-muted-foreground mx-auto mb-1" />
                    <p className="text-sm font-heading font-bold text-foreground">{project.units}</p>
                    <p className="text-[10px] text-muted-foreground">وحدة</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-2 text-center">
                    <Users className="w-4 h-4 text-muted-foreground mx-auto mb-1" />
                    <p className="text-sm font-heading font-bold text-foreground">{project.sold}</p>
                    <p className="text-[10px] text-muted-foreground">مباع</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-2 text-center">
                    <Calendar className="w-4 h-4 text-muted-foreground mx-auto mb-1" />
                    <p className="text-sm font-heading font-bold text-foreground">{project.endDate}</p>
                    <p className="text-[10px] text-muted-foreground">التسليم</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">نسبة الإنجاز</span>
                    <span className="font-heading font-bold text-foreground">{project.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all ${progressColor(project.progress)}`} style={{ width: `${project.progress}%` }} />
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
                  <span className="text-xs text-muted-foreground">المدير: {project.manager}</span>
                  <span className="text-sm font-heading font-bold text-primary">{project.budget} ر.س</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Projects;
