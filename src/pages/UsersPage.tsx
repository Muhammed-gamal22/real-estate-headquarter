import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Plus, Search, Shield, ShieldCheck, User, MoreVertical } from "lucide-react";

const users = [
  { id: 1, name: "أحمد محمد", email: "ahmed@aqari.sa", role: "مدير النظام", status: "نشط", lastLogin: "منذ ساعة", avatar: "أ" },
  { id: 2, name: "سارة العتيبي", email: "sara@aqari.sa", role: "مدير مبيعات", status: "نشط", lastLogin: "منذ 3 ساعات", avatar: "س" },
  { id: 3, name: "خالد الغامدي", email: "khaled@aqari.sa", role: "وكيل مبيعات", status: "نشط", lastLogin: "أمس", avatar: "خ" },
  { id: 4, name: "نورة السلمان", email: "noura@aqari.sa", role: "وكيل مبيعات", status: "نشط", lastLogin: "منذ يومين", avatar: "ن" },
  { id: 5, name: "فهد الحربي", email: "fahad@aqari.sa", role: "محاسب", status: "غير نشط", lastLogin: "منذ أسبوع", avatar: "ف" },
  { id: 6, name: "مريم الدوسري", email: "mariam@aqari.sa", role: "وكيل مبيعات", status: "نشط", lastLogin: "اليوم", avatar: "م" },
];

const roleColors: Record<string, string> = {
  "مدير النظام": "stat-gradient-purple",
  "مدير مبيعات": "stat-gradient-blue",
  "وكيل مبيعات": "stat-gradient-green",
  "محاسب": "stat-gradient-amber",
};

const roleIcon: Record<string, typeof Shield> = {
  "مدير النظام": ShieldCheck,
  "مدير مبيعات": Shield,
  "وكيل مبيعات": User,
  "محاسب": User,
};

const UsersPage = () => {
  return (
    <div className="min-h-screen bg-background font-body">
      <DashboardSidebar />
      <main className="mr-64 p-6 lg:p-8 transition-all duration-300">
        <DashboardHeader />
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-heading font-bold text-foreground">إدارة المستخدمين</h2>
              <p className="text-sm text-muted-foreground mt-1">{users.length} مستخدم</p>
            </div>
            <Button className="gap-2"><Plus className="w-4 h-4" />إضافة مستخدم</Button>
          </div>

          {/* Search */}
          <div className="glass-card rounded-xl p-4 flex items-center gap-3">
            <div className="flex items-center gap-2 bg-background border border-border rounded-lg px-3 py-2 flex-1">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input type="text" placeholder="بحث عن مستخدم..." className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground" />
            </div>
          </div>

          {/* Users Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {users.map(user => {
              const RoleIcon = roleIcon[user.role] || User;
              return (
                <div key={user.id} className="glass-card rounded-xl p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl ${roleColors[user.role] || "stat-gradient-blue"} flex items-center justify-center text-primary-foreground font-heading font-bold text-lg`}>
                        {user.avatar}
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-foreground">{user.name}</h3>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    <button className="text-muted-foreground hover:text-foreground"><MoreVertical className="w-4 h-4" /></button>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <RoleIcon className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{user.role}</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${user.status === "نشط" ? "bg-success/10 text-success border-success/20" : "bg-muted text-muted-foreground border-border"}`}>
                      {user.status}
                    </span>
                    <span className="text-xs text-muted-foreground">آخر دخول: {user.lastLogin}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};

export default UsersPage;
