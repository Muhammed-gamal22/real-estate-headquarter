import { useState } from "react";
import { useHq, type Plan, hqUid } from "@/contexts/HqContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Check, Star } from "lucide-react";
import { toast } from "sonner";
import HeaderCard from "@/components/HeaderCard";

const empty: Plan = { id: "", name: "", priceMonthly: 0, maxProperties: 0, maxUsers: 0, features: [] };

const HqPlans = () => {
  const { plans, upsertPlan, deletePlan } = useHq();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Plan>(empty);
  const [featuresText, setFeaturesText] = useState("");

  const startAdd = () => { setForm({ ...empty, id: "p_" + hqUid() }); setFeaturesText(""); setOpen(true); };
  const startEdit = (p: Plan) => { setForm(p); setFeaturesText(p.features.join("\n")); setOpen(true); };

  const submit = () => {
    if (!form.name.trim()) { toast.error("الاسم مطلوب"); return; }
    upsertPlan({ ...form, features: featuresText.split("\n").map(s => s.trim()).filter(Boolean) });
    toast.success("تم الحفظ");
    setOpen(false);
  };

  return (
    <>
    <HeaderCard title="إدارة الباقات" subtitle="تخصيص باقات الاشتراك والمزايا" action={
      <Button onClick={startAdd} className="gap-2"><Plus className="w-4 h-4" />باقة جديدة</Button>
    }/>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {plans.map(p => (
          <div key={p.id} className={`glass-card rounded-2xl p-6 relative ${p.popular ? "ring-2 ring-primary" : ""}`}>
            {p.popular && (
              <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center gap-1">
                <Star className="w-3 h-3" />الأكثر طلبًا
              </div>
            )}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-heading font-bold">{p.name}</h3>
                <p className="text-3xl font-bold mt-2">{p.priceMonthly.toLocaleString()} <span className="text-sm font-normal text-muted-foreground">ر.س/شهر</span></p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => startEdit(p)} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground"><Edit className="w-4 h-4" /></button>
                <button onClick={() => { if (confirm("حذف الباقة؟")) { deletePlan(p.id); toast.success("تم الحذف"); } }} className="w-8 h-8 rounded-lg hover:bg-destructive/10 text-destructive flex items-center justify-center"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4 text-center">
              <div className="bg-muted/50 rounded-lg py-2"><p className="text-xs text-muted-foreground">حد العقارات</p><p className="font-bold">{p.maxProperties === 9999 ? "غير محدود" : p.maxProperties}</p></div>
              <div className="bg-muted/50 rounded-lg py-2"><p className="text-xs text-muted-foreground">حد المستخدمين</p><p className="font-bold">{p.maxUsers}</p></div>
            </div>
            <ul className="space-y-2">
              {p.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <Check className="w-4 h-4 text-success shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent dir="rtl">
          <DialogHeader><DialogTitle>{form.id && plans.find(p => p.id === form.id) ? "تعديل الباقة" : "باقة جديدة"}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label>اسم الباقة</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-2"><Label>السعر/شهر</Label><Input type="number" value={form.priceMonthly} onChange={(e) => setForm({ ...form, priceMonthly: +e.target.value })} /></div>
              <div className="space-y-2"><Label>حد العقارات</Label><Input type="number" value={form.maxProperties} onChange={(e) => setForm({ ...form, maxProperties: +e.target.value })} /></div>
              <div className="space-y-2"><Label>حد المستخدمين</Label><Input type="number" value={form.maxUsers} onChange={(e) => setForm({ ...form, maxUsers: +e.target.value })} /></div>
            </div>
            <div className="space-y-2"><Label>المزايا (سطر لكل ميزة)</Label><Textarea rows={5} value={featuresText} onChange={(e) => setFeaturesText(e.target.value)} /></div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="popular" checked={!!form.popular} onChange={(e) => setForm({ ...form, popular: e.target.checked })} />
              <Label htmlFor="popular">باقة مميزة (الأكثر طلبًا)</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>إلغاء</Button>
            <Button onClick={submit}>حفظ</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default HqPlans;
