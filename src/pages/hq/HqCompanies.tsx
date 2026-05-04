import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useCompanies, type Company, type SubscriptionPlan, type SubscriptionStatus } from "@/contexts/CompaniesContext";
import { useHq } from "@/contexts/HqContext";
import HqShell from "@/components/hq/HqShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, Edit, ArrowLeft, Search, Power, PowerOff } from "lucide-react";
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

const HqCompanies = () => {
  const navigate = useNavigate();
  const { companies, data, addCompany, updateCompany, deleteCompany } = useCompanies();
  const { logActivity } = useHq();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Company | null>(null);
  const [form, setForm] = useState(empty);
  const [q, setQ] = useState("");
  const [planFilter, setPlanFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = useMemo(() => companies.filter(c => {
    if (q && !c.name.includes(q) && !c.email.includes(q)) return false;
    if (planFilter !== "all" && c.plan !== planFilter) return false;
    if (statusFilter !== "all" && c.subscriptionStatus !== statusFilter) return false;
    return true;
  }), [companies, q, planFilter, statusFilter]);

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
    if (editing) {
      updateCompany(editing.id, form);
      logActivity({ actor: "Super Admin", action: "حدّث شركة", target: form.name, companyId: editing.id });
      toast.success("تم تحديث الشركة");
    } else {
      addCompany(form);
      logActivity({ actor: "Super Admin", action: "أضاف شركة", target: form.name });
      toast.success("تم إضافة الشركة");
    }
    setOpen(false);
  };

  const remove = (c: Company) => {
    if (confirm(`حذف ${c.name} وكل بياناتها؟`)) {
      deleteCompany(c.id);
      logActivity({ actor: "Super Admin", action: "حذف شركة", target: c.name });
      toast.success("تم الحذف");
    }
  };

  const toggleStatus = (c: Company) => {
    const next: SubscriptionStatus = c.subscriptionStatus === "نشط" ? "منتهى" : "نشط";
    updateCompany(c.id, { subscriptionStatus: next });
    logActivity({ actor: "Super Admin", action: next === "نشط" ? "فعّل اشتراك" : "علّق اشتراك", target: c.name, companyId: c.id });
    toast.success("تم التحديث");
  };

  return (
    <HqShell title="إدارة الشركات" subtitle={`${companies.length} شركة فى المنصة`} action={
      <Button onClick={startAdd} className="gap-2"><Plus className="w-4 h-4" />إضافة شركة</Button>
    }>
      <div className="glass-card rounded-2xl p-4 mb-5 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-64">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="بحث بالاسم أو البريد" className="pr-10" />
        </div>
        <Select value={planFilter} onValueChange={setPlanFilter}>
          <SelectTrigger className="w-40"><SelectValue placeholder="الباقة" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">كل الباقات</SelectItem>
            {PLANS.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40"><SelectValue placeholder="الحالة" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">كل الحالات</SelectItem>
            {STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="text-right p-3 font-medium">الشركة</th>
                <th className="text-right p-3 font-medium">التواصل</th>
                <th className="text-right p-3 font-medium">الباقة</th>
                <th className="text-right p-3 font-medium">الحالة</th>
                <th className="text-right p-3 font-medium">التجديد</th>
                <th className="text-right p-3 font-medium">البيانات</th>
                <th className="text-right p-3 font-medium">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => {
                const d = data[c.id];
                return (
                  <tr key={c.id} className="border-t border-border hover:bg-muted/30">
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg stat-gradient-blue flex items-center justify-center text-primary-foreground font-bold">{c.name.charAt(0)}</div>
                        <div>
                          <p className="font-medium">{c.name}</p>
                          <p className="text-xs text-muted-foreground">{c.commercialRegister}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3">
                      <p className="text-xs">{c.email}</p>
                      <p className="text-xs text-muted-foreground" dir="ltr">{c.phone}</p>
                    </td>
                    <td className="p-3"><span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${planColor[c.plan]}`}>{c.plan}</span></td>
                    <td className="p-3"><span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusColor[c.subscriptionStatus]}`}>{c.subscriptionStatus}</span></td>
                    <td className="p-3 text-xs">{c.renewalDate}</td>
                    <td className="p-3">
                      <div className="flex gap-1.5 text-[10px] text-muted-foreground">
                        <span className="bg-muted px-1.5 py-0.5 rounded">{d?.properties.length ?? 0} عقار</span>
                        <span className="bg-muted px-1.5 py-0.5 rounded">{d?.leads.length ?? 0} عميل</span>
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="flex gap-1">
                        <button title="دخول الداشبورد" onClick={() => navigate(`/admin/${c.id}`)} className="w-8 h-8 rounded-lg hover:bg-primary/10 text-primary flex items-center justify-center"><ArrowLeft className="w-4 h-4" /></button>
                        <button title="تفعيل/إيقاف" onClick={() => toggleStatus(c)} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground">
                          {c.subscriptionStatus === "نشط" ? <PowerOff className="w-4 h-4" /> : <Power className="w-4 h-4" />}
                        </button>
                        <button title="تعديل" onClick={() => startEdit(c)} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground"><Edit className="w-4 h-4" /></button>
                        <button title="حذف" onClick={() => remove(c)} className="w-8 h-8 rounded-lg hover:bg-destructive/10 text-destructive flex items-center justify-center"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="p-8 text-center text-muted-foreground">لا توجد نتائج</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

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
    </HqShell>
  );
};

export default HqCompanies;
