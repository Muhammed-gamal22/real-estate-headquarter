import { useState } from "react";
import { useParams } from "react-router-dom";
import CompanyShell from "@/components/admin/CompanyShell";
import { useCompanies, newId, type CompanyProject } from "@/contexts/CompaniesContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Edit, Trash2, MapPin, Building2, Users, Calendar } from "lucide-react";
import { toast } from "sonner";

const STATUSES: CompanyProject["status"][] = ["تخطيط", "قيد التنفيذ", "مكتمل"];
const statusColor: Record<string, string> = {
  "قيد التنفيذ": "bg-info/10 text-info border-info/20",
  "مكتمل": "bg-success/10 text-success border-success/20",
  "تخطيط": "bg-warning/10 text-warning border-warning/20",
};

const empty: Omit<CompanyProject, "id"> = {
  name: "", location: "", units: 0, sold: 0, progress: 0,
  status: "تخطيط", endDate: "", manager: "", budget: 0,
};

const CompanyProjects = () => {
  const { companyId = "" } = useParams();
  const { getData, addItem, updateItem, deleteItem } = useCompanies();
  const items = getData(companyId).projects;
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<CompanyProject | null>(null);
  const [form, setForm] = useState(empty);

  const startAdd = () => { setEditing(null); setForm(empty); setOpen(true); };
  const startEdit = (p: CompanyProject) => { setEditing(p); const { id, ...rest } = p; setForm(rest); setOpen(true); };
  const submit = () => {
    if (!form.name.trim()) { toast.error("الاسم مطلوب"); return; }
    if (editing) { updateItem(companyId, "projects", editing.id, form); toast.success("تم التحديث"); }
    else { addItem(companyId, "projects", { ...form, id: newId() }); toast.success("تمت الإضافة"); }
    setOpen(false);
  };
  const remove = (id: string) => { if (confirm("حذف المشروع؟")) { deleteItem(companyId, "projects", id); toast.success("تم الحذف"); } };

  return (
    <CompanyShell subtitle="إدارة مشاريع الشركة">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div><h2 className="text-xl font-heading font-bold">المشاريع</h2><p className="text-sm text-muted-foreground">{items.length} مشروع</p></div>
          <Button onClick={startAdd} className="gap-2"><Plus className="w-4 h-4" />مشروع جديد</Button>
        </div>

        {items.length === 0 ? (
          <div className="glass-card rounded-xl p-12 text-center text-muted-foreground">لا توجد مشاريع.</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {items.map((p) => (
              <div key={p.id} className="glass-card rounded-xl p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-heading font-bold text-lg">{p.name}</h3>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm mt-1"><MapPin className="w-3.5 h-3.5" />{p.location}</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className={`px-2.5 py-1 rounded-lg text-xs border ${statusColor[p.status]}`}>{p.status}</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-muted/50 rounded-lg p-2 text-center"><Building2 className="w-4 h-4 mx-auto mb-1 text-muted-foreground" /><p className="text-sm font-bold">{p.units}</p><p className="text-[10px] text-muted-foreground">وحدة</p></div>
                  <div className="bg-muted/50 rounded-lg p-2 text-center"><Users className="w-4 h-4 mx-auto mb-1 text-muted-foreground" /><p className="text-sm font-bold">{p.sold}</p><p className="text-[10px] text-muted-foreground">مباع</p></div>
                  <div className="bg-muted/50 rounded-lg p-2 text-center"><Calendar className="w-4 h-4 mx-auto mb-1 text-muted-foreground" /><p className="text-sm font-bold">{p.endDate}</p><p className="text-[10px] text-muted-foreground">التسليم</p></div>
                </div>
                <div className="space-y-2 mb-3">
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">نسبة الإنجاز</span><span className="font-bold">{p.progress}%</span></div>
                  <div className="w-full h-2 bg-muted rounded-full"><div className="h-full bg-primary rounded-full" style={{ width: `${p.progress}%` }} /></div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <span className="text-xs text-muted-foreground">{p.manager}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-primary">{p.budget.toLocaleString("ar-SA")} ر.س</span>
                    <button onClick={() => startEdit(p)} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => remove(p.id)} className="w-8 h-8 rounded-lg hover:bg-destructive/10 flex items-center justify-center text-destructive"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent dir="rtl" className="max-w-2xl">
          <DialogHeader><DialogTitle>{editing ? "تعديل مشروع" : "إضافة مشروع"}</DialogTitle></DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 md:col-span-2"><Label>اسم المشروع</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="space-y-2"><Label>الموقع</Label><Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
            <div className="space-y-2"><Label>المدير</Label><Input value={form.manager} onChange={(e) => setForm({ ...form, manager: e.target.value })} /></div>
            <div className="space-y-2"><Label>عدد الوحدات</Label><Input type="number" value={form.units} onChange={(e) => setForm({ ...form, units: +e.target.value })} /></div>
            <div className="space-y-2"><Label>المباع</Label><Input type="number" value={form.sold} onChange={(e) => setForm({ ...form, sold: +e.target.value })} /></div>
            <div className="space-y-2"><Label>الإنجاز %</Label><Input type="number" min={0} max={100} value={form.progress} onChange={(e) => setForm({ ...form, progress: +e.target.value })} /></div>
            <div className="space-y-2"><Label>الميزانية (ر.س)</Label><Input type="number" value={form.budget} onChange={(e) => setForm({ ...form, budget: +e.target.value })} /></div>
            <div className="space-y-2"><Label>تاريخ التسليم</Label><Input value={form.endDate} placeholder="مثال: 2026-12" onChange={(e) => setForm({ ...form, endDate: e.target.value })} /></div>
            <div className="space-y-2">
              <Label>الحالة</Label>
              <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as any })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>إلغاء</Button>
            <Button onClick={submit}>{editing ? "حفظ" : "إضافة"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </CompanyShell>
  );
};

export default CompanyProjects;
