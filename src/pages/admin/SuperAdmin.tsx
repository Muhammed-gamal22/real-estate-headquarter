import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCompanies, type Company, type SubscriptionPlan, type SubscriptionStatus } from "@/contexts/CompaniesContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Building2, ArrowLeft, Trash2, Edit, Users, Home, FolderKanban, CreditCard, Crown } from "lucide-react";
import { toast } from "sonner";

const PLANS: SubscriptionPlan[] = ["أساسى", "احترافى", "مؤسسى"];
const STATUSES: SubscriptionStatus[] = ["نشط", "تجريبى", "منتهى"];

const planColor: Record<SubscriptionPlan, string> = {
  "أساسى": "bg-muted text-foreground border-border",
  "احترافى": "bg-info/10 text-info border-info/20",
  "مؤسسى": "bg-accent/10 text-accent border-accent/20",
};
const statusColor: Record<SubscriptionStatus, string> = {
  "نشط": "bg-success/10 text-success border-success/20",
  "تجريبى": "bg-warning/10 text-warning border-warning/20",
  "منتهى": "bg-destructive/10 text-destructive border-destructive/20",
};

const empty = {
  name: "", email: "", phone: "", address: "", commercialRegister: "",
  plan: "احترافى" as SubscriptionPlan, subscriptionStatus: "تجريبى" as SubscriptionStatus,
  renewalDate: new Date().toISOString().slice(0, 10),
};

const SuperAdmin = () => {
  const navigate = useNavigate();
  const { companies, data, addCompany, updateCompany, deleteCompany } = useCompanies();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Company | null>(null);
  const [form, setForm] = useState(empty);

  const startAdd = () => { setEditing(null); setForm(empty); setOpen(true); };
  const startEdit = (c: Company) => {
    setEditing(c);
    setForm({
      name: c.name, email: c.email, phone: c.phone, address: c.address,
      commercialRegister: c.commercialRegister, plan: c.plan,
      subscriptionStatus: c.subscriptionStatus, renewalDate: c.renewalDate,
    });
    setOpen(true);
  };

  const submit = () => {
    if (!form.name.trim() || !form.email.trim()) { toast.error("الاسم والبريد مطلوبان"); return; }
    if (editing) { updateCompany(editing.id, form); toast.success("تم تحديث الشركة"); }
    else { addCompany(form); toast.success("تم إضافة الشركة"); }
    setOpen(false);
  };

  const remove = (id: string) => {
    if (confirm("حذف الشركة وكل بياناتها؟")) { deleteCompany(id); toast.success("تم الحذف"); }
  };

  const totals = companies.reduce((acc, c) => {
    const d = data[c.id];
    if (d) {
      acc.props += d.properties.length;
      acc.projects += d.projects.length;
      acc.units += d.units.length;
      acc.leads += d.leads.length;
    }
    return acc;
  }, { props: 0, projects: 0, units: 0, leads: 0 });

  return (
    <div className="min-h-screen bg-background font-body p-6 lg:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <button onClick={() => navigate("/")} className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 mb-2">
              <ArrowLeft className="w-4 h-4" /> الموقع العام
            </button>
            <h1 className="text-3xl font-heading font-bold text-foreground">إدارة الشركات (Super Admin)</h1>
            <p className="text-muted-foreground mt-1">إدارة كل الشركات المشتركة فى المنصة</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate("/hq")} className="gap-2"><Crown className="w-4 h-4" />المركز الرئيسى (HQ)</Button>
            <Button onClick={startAdd} className="gap-2"><Plus className="w-4 h-4" />إضافة شركة</Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { label: "الشركات", value: companies.length, icon: Building2, grad: "stat-gradient-blue" },
            { label: "اشتراكات نشطة", value: companies.filter(c => c.subscriptionStatus === "نشط").length, icon: CreditCard, grad: "stat-gradient-green" },
            { label: "إجمالى العقارات", value: totals.props, icon: Home, grad: "stat-gradient-amber" },
            { label: "إجمالى المشاريع", value: totals.projects, icon: FolderKanban, grad: "stat-gradient-purple" },
            { label: "إجمالى العملاء", value: totals.leads, icon: Users, grad: "stat-gradient-blue" },
          ].map((s) => (
            <div key={s.label} className="glass-card rounded-xl p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                  <p className="text-2xl font-heading font-bold mt-1">{s.value}</p>
                </div>
                <div className={`w-10 h-10 rounded-xl ${s.grad} flex items-center justify-center`}>
                  <s.icon className="w-5 h-5 text-primary-foreground" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Companies grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {companies.map((c) => {
            const d = data[c.id];
            return (
              <div key={c.id} className="glass-card rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl stat-gradient-blue flex items-center justify-center text-primary-foreground font-heading font-bold text-lg">
                      {c.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-foreground">{c.name}</h3>
                      <p className="text-xs text-muted-foreground">{c.email}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => startEdit(c)} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => remove(c.id)} className="w-8 h-8 rounded-lg hover:bg-destructive/10 flex items-center justify-center text-destructive"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${planColor[c.plan]}`}>{c.plan}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusColor[c.subscriptionStatus]}`}>{c.subscriptionStatus}</span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border border-border">تجديد: {c.renewalDate}</span>
                </div>

                <div className="grid grid-cols-4 gap-2 mb-4 text-center">
                  <div className="bg-muted/50 rounded-lg py-2"><p className="text-sm font-bold">{d?.properties.length ?? 0}</p><p className="text-[10px] text-muted-foreground">عقارات</p></div>
                  <div className="bg-muted/50 rounded-lg py-2"><p className="text-sm font-bold">{d?.projects.length ?? 0}</p><p className="text-[10px] text-muted-foreground">مشاريع</p></div>
                  <div className="bg-muted/50 rounded-lg py-2"><p className="text-sm font-bold">{d?.units.length ?? 0}</p><p className="text-[10px] text-muted-foreground">وحدات</p></div>
                  <div className="bg-muted/50 rounded-lg py-2"><p className="text-sm font-bold">{d?.leads.length ?? 0}</p><p className="text-[10px] text-muted-foreground">عملاء</p></div>
                </div>

                <Button onClick={() => navigate(`/admin/${c.id}`)} className="w-full">دخول الداشبورد</Button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent dir="rtl" className="max-w-2xl">
          <DialogHeader><DialogTitle>{editing ? "تعديل بيانات الشركة" : "إضافة شركة جديدة"}</DialogTitle></DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2"><Label>اسم الشركة *</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="space-y-2"><Label>البريد الإلكترونى *</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div className="space-y-2"><Label>الهاتف</Label><Input dir="ltr" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div className="space-y-2"><Label>السجل التجارى</Label><Input dir="ltr" value={form.commercialRegister} onChange={(e) => setForm({ ...form, commercialRegister: e.target.value })} /></div>
            <div className="space-y-2 md:col-span-2"><Label>العنوان</Label><Input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
            <div className="space-y-2">
              <Label>الباقة</Label>
              <Select value={form.plan} onValueChange={(v) => setForm({ ...form, plan: v as SubscriptionPlan })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{PLANS.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>حالة الاشتراك</Label>
              <Select value={form.subscriptionStatus} onValueChange={(v) => setForm({ ...form, subscriptionStatus: v as SubscriptionStatus })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2"><Label>تاريخ التجديد</Label><Input type="date" value={form.renewalDate} onChange={(e) => setForm({ ...form, renewalDate: e.target.value })} /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>إلغاء</Button>
            <Button onClick={submit}>{editing ? "حفظ" : "إضافة"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SuperAdmin;
