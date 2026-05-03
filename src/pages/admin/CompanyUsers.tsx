import { useState } from "react";
import { useParams } from "react-router-dom";
import CompanyShell from "@/components/admin/CompanyShell";
import { useCompanies, newId, type CompanyUser } from "@/contexts/CompaniesContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Edit, Trash2, Shield, ShieldCheck, User } from "lucide-react";
import { toast } from "sonner";

const ROLES: CompanyUser["role"][] = ["مدير النظام", "مدير مبيعات", "وكيل مبيعات", "محاسب"];
const STATUSES: CompanyUser["status"][] = ["نشط", "غير نشط"];
const roleColor: Record<string, string> = {
  "مدير النظام": "stat-gradient-purple",
  "مدير مبيعات": "stat-gradient-blue",
  "وكيل مبيعات": "stat-gradient-green",
  "محاسب": "stat-gradient-amber",
};
const roleIcon: Record<string, typeof Shield> = {
  "مدير النظام": ShieldCheck, "مدير مبيعات": Shield, "وكيل مبيعات": User, "محاسب": User,
};
const empty: Omit<CompanyUser, "id"> = { name: "", email: "", role: "وكيل مبيعات", status: "نشط", lastLogin: "—" };

const CompanyUsers = () => {
  const { companyId = "" } = useParams();
  const { getData, addItem, updateItem, deleteItem } = useCompanies();
  const items = getData(companyId).users;
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<CompanyUser | null>(null);
  const [form, setForm] = useState(empty);

  const startAdd = () => { setEditing(null); setForm(empty); setOpen(true); };
  const startEdit = (u: CompanyUser) => { setEditing(u); const { id, ...rest } = u; setForm(rest); setOpen(true); };
  const submit = () => {
    if (!form.name.trim() || !form.email.trim()) { toast.error("الاسم والبريد مطلوبان"); return; }
    if (editing) { updateItem(companyId, "users", editing.id, form); toast.success("تم"); }
    else { addItem(companyId, "users", { ...form, id: newId() }); toast.success("تمت الإضافة"); }
    setOpen(false);
  };
  const remove = (id: string) => { if (confirm("حذف المستخدم؟")) { deleteItem(companyId, "users", id); toast.success("تم"); } };

  return (
    <CompanyShell subtitle="إدارة مستخدمى الشركة">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div><h2 className="text-xl font-heading font-bold">المستخدمون</h2><p className="text-sm text-muted-foreground">{items.length} مستخدم</p></div>
          <Button onClick={startAdd} className="gap-2"><Plus className="w-4 h-4" />إضافة مستخدم</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map(u => {
            const Icon = roleIcon[u.role] || User;
            return (
              <div key={u.id} className="glass-card rounded-xl p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl ${roleColor[u.role]} flex items-center justify-center text-primary-foreground font-bold text-lg`}>{u.name.charAt(0)}</div>
                    <div><h3 className="font-heading font-semibold">{u.name}</h3><p className="text-xs text-muted-foreground">{u.email}</p></div>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => startEdit(u)} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => remove(u.id)} className="w-8 h-8 rounded-lg hover:bg-destructive/10 text-destructive flex items-center justify-center"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-3"><Icon className="w-4 h-4 text-muted-foreground" /><span className="text-sm text-muted-foreground">{u.role}</span></div>
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs border ${u.status === "نشط" ? "bg-success/10 text-success border-success/20" : "bg-muted text-muted-foreground border-border"}`}>{u.status}</span>
                  <span className="text-xs text-muted-foreground">آخر دخول: {u.lastLogin}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent dir="rtl" className="max-w-lg">
          <DialogHeader><DialogTitle>{editing ? "تعديل مستخدم" : "إضافة مستخدم"}</DialogTitle></DialogHeader>
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-2"><Label>الاسم</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="space-y-2"><Label>البريد</Label><Input type="email" dir="ltr" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div className="space-y-2"><Label>الدور</Label>
              <Select value={form.role} onValueChange={(v) => setForm({ ...form, role: v as any })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{ROLES.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2"><Label>الحالة</Label>
              <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as any })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>إلغاء</Button><Button onClick={submit}>{editing ? "حفظ" : "إضافة"}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </CompanyShell>
  );
};

export default CompanyUsers;
