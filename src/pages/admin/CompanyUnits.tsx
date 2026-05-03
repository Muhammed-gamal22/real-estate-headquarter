import { useState } from "react";
import { useParams } from "react-router-dom";
import CompanyShell from "@/components/admin/CompanyShell";
import { useCompanies, newId, type CompanyUnit } from "@/contexts/CompaniesContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Edit, Trash2 } from "lucide-react";
import { toast } from "sonner";

const STATUSES: CompanyUnit["status"][] = ["متاح", "محجوز", "مباع"];
const statusColor: Record<string, string> = {
  "متاح": "bg-success/10 text-success border-success/20",
  "محجوز": "bg-warning/10 text-warning border-warning/20",
  "مباع": "bg-destructive/10 text-destructive border-destructive/20",
};
const empty: Omit<CompanyUnit, "id"> = { name: "", project: "", type: "شقة", beds: 0, baths: 0, area: 0, price: 0, status: "متاح" };

const CompanyUnits = () => {
  const { companyId = "" } = useParams();
  const { getData, addItem, updateItem, deleteItem } = useCompanies();
  const data = getData(companyId);
  const items = data.units;
  const projects = data.projects;
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<CompanyUnit | null>(null);
  const [form, setForm] = useState(empty);

  const startAdd = () => { setEditing(null); setForm({ ...empty, project: projects[0]?.name ?? "" }); setOpen(true); };
  const startEdit = (u: CompanyUnit) => { setEditing(u); const { id, ...rest } = u; setForm(rest); setOpen(true); };
  const submit = () => {
    if (!form.name.trim()) { toast.error("الاسم مطلوب"); return; }
    if (editing) { updateItem(companyId, "units", editing.id, form); toast.success("تم التحديث"); }
    else { addItem(companyId, "units", { ...form, id: newId() }); toast.success("تمت الإضافة"); }
    setOpen(false);
  };
  const remove = (id: string) => { if (confirm("حذف الوحدة؟")) { deleteItem(companyId, "units", id); toast.success("تم"); } };

  return (
    <CompanyShell subtitle="إدارة وحدات الشركة">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div><h2 className="text-xl font-heading font-bold">الوحدات</h2><p className="text-sm text-muted-foreground">{items.length} وحدة</p></div>
          <Button onClick={startAdd} className="gap-2"><Plus className="w-4 h-4" />إضافة وحدة</Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[{ l: "الكل", v: items.length, c: "text-foreground" },
            { l: "متاحة", v: items.filter(u => u.status === "متاح").length, c: "text-success" },
            { l: "محجوزة", v: items.filter(u => u.status === "محجوز").length, c: "text-warning" },
            { l: "مباعة", v: items.filter(u => u.status === "مباع").length, c: "text-destructive" }].map(s => (
              <div key={s.l} className="glass-card rounded-xl p-4 text-center">
                <p className={`text-2xl font-heading font-bold ${s.c}`}>{s.v}</p>
                <p className="text-sm text-muted-foreground">{s.l}</p>
              </div>
          ))}
        </div>

        <div className="glass-card rounded-xl overflow-hidden">
          {items.length === 0 ? <div className="p-12 text-center text-muted-foreground">لا توجد وحدات</div> : (
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border bg-muted/30">
                {["الاسم", "المشروع", "النوع", "المساحة", "السعر", "الحالة", "إجراءات"].map(h =>
                  <th key={h} className="text-right py-3 px-4 text-muted-foreground font-medium">{h}</th>)}
              </tr></thead>
              <tbody>
                {items.map(u => (
                  <tr key={u.id} className="border-b border-border/50 hover:bg-muted/50">
                    <td className="py-3 px-4 font-medium">{u.name}</td>
                    <td className="py-3 px-4 text-muted-foreground">{u.project}</td>
                    <td className="py-3 px-4 text-muted-foreground">{u.type}</td>
                    <td className="py-3 px-4 text-muted-foreground">{u.area} م²</td>
                    <td className="py-3 px-4 font-bold text-primary">{u.price.toLocaleString("ar-SA")} ر.س</td>
                    <td className="py-3 px-4"><span className={`px-2.5 py-0.5 rounded-full text-xs border ${statusColor[u.status]}`}>{u.status}</span></td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1">
                        <button onClick={() => startEdit(u)} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => remove(u.id)} className="w-8 h-8 rounded-lg hover:bg-destructive/10 text-destructive flex items-center justify-center"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent dir="rtl" className="max-w-2xl">
          <DialogHeader><DialogTitle>{editing ? "تعديل وحدة" : "إضافة وحدة"}</DialogTitle></DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2"><Label>اسم الوحدة</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="space-y-2">
              <Label>المشروع</Label>
              <Select value={form.project} onValueChange={(v) => setForm({ ...form, project: v })}>
                <SelectTrigger><SelectValue placeholder="اختر مشروع" /></SelectTrigger>
                <SelectContent>{projects.map(p => <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2"><Label>النوع</Label><Input value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} /></div>
            <div className="space-y-2"><Label>المساحة</Label><Input type="number" value={form.area} onChange={(e) => setForm({ ...form, area: +e.target.value })} /></div>
            <div className="space-y-2"><Label>غرف</Label><Input type="number" value={form.beds} onChange={(e) => setForm({ ...form, beds: +e.target.value })} /></div>
            <div className="space-y-2"><Label>حمامات</Label><Input type="number" value={form.baths} onChange={(e) => setForm({ ...form, baths: +e.target.value })} /></div>
            <div className="space-y-2"><Label>السعر</Label><Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: +e.target.value })} /></div>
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

export default CompanyUnits;
