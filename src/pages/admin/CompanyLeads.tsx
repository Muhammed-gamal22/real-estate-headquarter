import { useState } from "react";
import { useParams } from "react-router-dom";
import CompanyShell from "@/components/admin/CompanyShell";
import { useCompanies, newId, type CompanyLead } from "@/contexts/CompaniesContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Edit, Trash2, Phone, Mail } from "lucide-react";
import { toast } from "sonner";

const STAGES: CompanyLead["stage"][] = ["جديد", "متابعة", "تفاوض", "مغلق", "ملغي"];
const stageColor: Record<string, string> = {
  "جديد": "bg-info/10 text-info border-info/20",
  "متابعة": "bg-warning/10 text-warning border-warning/20",
  "تفاوض": "bg-accent/10 text-accent border-accent/20",
  "مغلق": "bg-success/10 text-success border-success/20",
  "ملغي": "bg-destructive/10 text-destructive border-destructive/20",
};

const empty: Omit<CompanyLead, "id"> = {
  name: "", phone: "", email: "", property: "", source: "موقع إلكترونى",
  stage: "جديد", date: new Date().toISOString().slice(0, 10), notes: "",
};

const CompanyLeads = () => {
  const { companyId = "" } = useParams();
  const { getData, addItem, updateItem, deleteItem } = useCompanies();
  const items = getData(companyId).leads;
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<CompanyLead | null>(null);
  const [form, setForm] = useState(empty);

  const startAdd = () => { setEditing(null); setForm(empty); setOpen(true); };
  const startEdit = (l: CompanyLead) => { setEditing(l); const { id, ...rest } = l; setForm(rest); setOpen(true); };
  const submit = () => {
    if (!form.name.trim()) { toast.error("الاسم مطلوب"); return; }
    if (editing) { updateItem(companyId, "leads", editing.id, form); toast.success("تم التحديث"); }
    else { addItem(companyId, "leads", { ...form, id: newId() }); toast.success("تمت الإضافة"); }
    setOpen(false);
  };
  const remove = (id: string) => { if (confirm("حذف العميل؟")) { deleteItem(companyId, "leads", id); toast.success("تم"); } };

  return (
    <CompanyShell subtitle="إدارة العملاء المحتملين">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div><h2 className="text-xl font-heading font-bold">العملاء المحتملون</h2><p className="text-sm text-muted-foreground">{items.length} عميل</p></div>
          <Button onClick={startAdd} className="gap-2"><Plus className="w-4 h-4" />إضافة عميل</Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {STAGES.map(s => (
            <div key={s} className="glass-card rounded-xl p-4 text-center">
              <p className="text-2xl font-heading font-bold">{items.filter(l => l.stage === s).length}</p>
              <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium border mt-1 ${stageColor[s]}`}>{s}</span>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-xl overflow-hidden">
          {items.length === 0 ? <div className="p-12 text-center text-muted-foreground">لا يوجد عملاء بعد</div> : (
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border bg-muted/30">
                {["العميل", "تواصل", "العقار", "المصدر", "المرحلة", "التاريخ", "إجراءات"].map(h =>
                  <th key={h} className="text-right py-3 px-4 text-muted-foreground font-medium">{h}</th>)}
              </tr></thead>
              <tbody>
                {items.map(l => (
                  <tr key={l.id} className="border-b border-border/50 hover:bg-muted/50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg stat-gradient-blue flex items-center justify-center text-primary-foreground font-bold">{l.name.charAt(0)}</div>
                        <div><p className="font-medium">{l.name}</p><p className="text-xs text-muted-foreground">{l.notes}</p></div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <a href={`tel:${l.phone}`} className="w-7 h-7 rounded-lg bg-success/10 flex items-center justify-center text-success"><Phone className="w-3.5 h-3.5" /></a>
                        <a href={`mailto:${l.email}`} className="w-7 h-7 rounded-lg bg-info/10 flex items-center justify-center text-info"><Mail className="w-3.5 h-3.5" /></a>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{l.property}</td>
                    <td className="py-3 px-4 text-muted-foreground">{l.source}</td>
                    <td className="py-3 px-4"><span className={`px-2.5 py-0.5 rounded-full text-xs border ${stageColor[l.stage]}`}>{l.stage}</span></td>
                    <td className="py-3 px-4 text-muted-foreground text-xs">{l.date}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1">
                        <button onClick={() => startEdit(l)} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => remove(l.id)} className="w-8 h-8 rounded-lg hover:bg-destructive/10 text-destructive flex items-center justify-center"><Trash2 className="w-4 h-4" /></button>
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
          <DialogHeader><DialogTitle>{editing ? "تعديل عميل" : "إضافة عميل"}</DialogTitle></DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2"><Label>الاسم</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="space-y-2"><Label>الهاتف</Label><Input dir="ltr" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div className="space-y-2"><Label>البريد</Label><Input type="email" dir="ltr" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div className="space-y-2"><Label>العقار المهتم به</Label><Input value={form.property} onChange={(e) => setForm({ ...form, property: e.target.value })} /></div>
            <div className="space-y-2"><Label>المصدر</Label><Input value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} /></div>
            <div className="space-y-2"><Label>التاريخ</Label><Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></div>
            <div className="space-y-2 md:col-span-2"><Label>المرحلة</Label>
              <Select value={form.stage} onValueChange={(v) => setForm({ ...form, stage: v as any })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{STAGES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2"><Label>ملاحظات</Label><Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>إلغاء</Button><Button onClick={submit}>{editing ? "حفظ" : "إضافة"}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </CompanyShell>
  );
};

export default CompanyLeads;
