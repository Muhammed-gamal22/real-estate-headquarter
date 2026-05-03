import { useState } from "react";
import { useParams } from "react-router-dom";
import CompanyShell from "@/components/admin/CompanyShell";
import { useCompanies, newId, type CompanyProperty } from "@/contexts/CompaniesContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Edit, Trash2, MapPin, Bed, Bath, Maximize } from "lucide-react";
import { toast } from "sonner";

const TYPES = ["فيلا", "شقة", "بنتهاوس", "أرض", "مكتب", "محل"];
const STATUSES: CompanyProperty["status"][] = ["متاح", "محجوز", "مباع"];
const statusColor: Record<string, string> = {
  "متاح": "bg-success/10 text-success border-success/20",
  "محجوز": "bg-warning/10 text-warning border-warning/20",
  "مباع": "bg-destructive/10 text-destructive border-destructive/20",
};

const empty: Omit<CompanyProperty, "id"> = {
  title: "", location: "", price: 0, beds: 0, baths: 0, area: 0,
  type: "شقة", status: "متاح",
  image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=250&fit=crop",
};

const CompanyProperties = () => {
  const { companyId = "" } = useParams();
  const { getData, addItem, updateItem, deleteItem } = useCompanies();
  const items = getData(companyId).properties;
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<CompanyProperty | null>(null);
  const [form, setForm] = useState(empty);

  const startAdd = () => { setEditing(null); setForm(empty); setOpen(true); };
  const startEdit = (p: CompanyProperty) => {
    setEditing(p);
    const { id, ...rest } = p; setForm(rest); setOpen(true);
  };
  const submit = () => {
    if (!form.title.trim()) { toast.error("العنوان مطلوب"); return; }
    if (editing) { updateItem(companyId, "properties", editing.id, form); toast.success("تم التحديث"); }
    else { addItem(companyId, "properties", { ...form, id: newId() }); toast.success("تمت الإضافة"); }
    setOpen(false);
  };
  const remove = (id: string) => { if (confirm("حذف العقار؟")) { deleteItem(companyId, "properties", id); toast.success("تم الحذف"); } };

  return (
    <CompanyShell subtitle="إدارة عقارات الشركة">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-heading font-bold">العقارات</h2>
            <p className="text-sm text-muted-foreground">إجمالى {items.length} عقار</p>
          </div>
          <Button onClick={startAdd} className="gap-2"><Plus className="w-4 h-4" />إضافة عقار</Button>
        </div>

        {items.length === 0 ? (
          <div className="glass-card rounded-xl p-12 text-center text-muted-foreground">لا توجد عقارات. أضف أول عقار للشركة.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((p) => (
              <div key={p.id} className="glass-card rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative h-48">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className={`px-2.5 py-1 rounded-lg text-xs border ${statusColor[p.status]}`}>{p.status}</span>
                    <span className="px-2.5 py-1 rounded-lg text-xs bg-card/80 backdrop-blur-sm">{p.type}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-heading font-semibold mb-1">{p.title}</h4>
                  <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3"><MapPin className="w-3.5 h-3.5" /><span>{p.location}</span></div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    {p.beds > 0 && <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" />{p.beds}</span>}
                    {p.baths > 0 && <span className="flex items-center gap-1"><Bath className="w-3.5 h-3.5" />{p.baths}</span>}
                    <span className="flex items-center gap-1"><Maximize className="w-3.5 h-3.5" />{p.area} م²</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-heading font-bold text-primary">{p.price.toLocaleString("ar-SA")} <span className="text-xs text-muted-foreground font-normal">ر.س</span></p>
                    <div className="flex gap-1">
                      <button onClick={() => startEdit(p)} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground"><Edit className="w-4 h-4" /></button>
                      <button onClick={() => remove(p.id)} className="w-8 h-8 rounded-lg hover:bg-destructive/10 flex items-center justify-center text-destructive"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent dir="rtl" className="max-w-2xl">
          <DialogHeader><DialogTitle>{editing ? "تعديل عقار" : "إضافة عقار"}</DialogTitle></DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 md:col-span-2"><Label>العنوان</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
            <div className="space-y-2"><Label>الموقع</Label><Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
            <div className="space-y-2"><Label>السعر (ر.س)</Label><Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: +e.target.value })} /></div>
            <div className="space-y-2"><Label>المساحة (م²)</Label><Input type="number" value={form.area} onChange={(e) => setForm({ ...form, area: +e.target.value })} /></div>
            <div className="space-y-2"><Label>غرف</Label><Input type="number" value={form.beds} onChange={(e) => setForm({ ...form, beds: +e.target.value })} /></div>
            <div className="space-y-2"><Label>حمامات</Label><Input type="number" value={form.baths} onChange={(e) => setForm({ ...form, baths: +e.target.value })} /></div>
            <div className="space-y-2">
              <Label>النوع</Label>
              <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>الحالة</Label>
              <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as any })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2"><Label>رابط الصورة</Label><Input dir="ltr" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} /></div>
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

export default CompanyProperties;
