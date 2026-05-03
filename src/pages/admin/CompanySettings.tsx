import { useParams } from "react-router-dom";
import CompanyShell from "@/components/admin/CompanyShell";
import { useCompanies, type SubscriptionPlan, type SubscriptionStatus } from "@/contexts/CompaniesContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const PLANS: SubscriptionPlan[] = ["أساسى", "احترافى", "مؤسسى"];
const STATUSES: SubscriptionStatus[] = ["نشط", "تجريبى", "منتهى"];

const planFeatures: Record<SubscriptionPlan, { price: string; perks: string[]; color: string }> = {
  "أساسى": { price: "299 ر.س / شهر", color: "border-border", perks: ["حتى 50 عقار", "5 مستخدمين", "تقارير أساسية", "دعم بالبريد"] },
  "احترافى": { price: "799 ر.س / شهر", color: "border-info/40", perks: ["حتى 500 عقار", "20 مستخدم", "تقارير متقدمة", "WhatsApp Business", "دعم فورى"] },
  "مؤسسى": { price: "1999 ر.س / شهر", color: "border-accent/40", perks: ["عقارات ومستخدمين بلا حدود", "تكامل API", "تقارير مخصصة", "مدير حساب", "تدريب مجانى"] },
};

const CompanySettings = () => {
  const { companyId = "" } = useParams();
  const { getCompany, updateCompany } = useCompanies();
  const company = getCompany(companyId);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", address: "", commercialRegister: "",
    plan: "احترافى" as SubscriptionPlan, subscriptionStatus: "نشط" as SubscriptionStatus, renewalDate: "",
  });

  useEffect(() => {
    if (company) setForm({
      name: company.name, email: company.email, phone: company.phone, address: company.address,
      commercialRegister: company.commercialRegister, plan: company.plan,
      subscriptionStatus: company.subscriptionStatus, renewalDate: company.renewalDate,
    });
  }, [company]);

  const save = () => { updateCompany(companyId, form); toast.success("تم حفظ التغييرات"); };
  const changePlan = (p: SubscriptionPlan) => { updateCompany(companyId, { plan: p }); setForm({ ...form, plan: p }); toast.success(`تم التحويل إلى الباقة ${p}`); };

  return (
    <CompanyShell subtitle="إعدادات الشركة والاشتراك">
      <Tabs defaultValue="info" dir="rtl">
        <TabsList>
          <TabsTrigger value="info">معلومات الشركة</TabsTrigger>
          <TabsTrigger value="subscription">الاشتراك والباقة</TabsTrigger>
        </TabsList>

        <TabsContent value="info">
          <div className="glass-card rounded-xl p-6 space-y-6">
            <h3 className="font-heading font-semibold text-lg">المعلومات الأساسية</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2"><Label>اسم الشركة</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
              <div className="space-y-2"><Label>البريد</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
              <div className="space-y-2"><Label>الهاتف</Label><Input dir="ltr" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
              <div className="space-y-2"><Label>السجل التجارى</Label><Input dir="ltr" value={form.commercialRegister} onChange={(e) => setForm({ ...form, commercialRegister: e.target.value })} /></div>
              <div className="space-y-2 md:col-span-2"><Label>العنوان</Label><Input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
            </div>
            <Button onClick={save}>حفظ التغييرات</Button>
          </div>
        </TabsContent>

        <TabsContent value="subscription" className="space-y-6">
          <div className="glass-card rounded-xl p-6 space-y-4">
            <h3 className="font-heading font-semibold text-lg">حالة الاشتراك الحالى</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2"><Label>الباقة الحالية</Label>
                <Select value={form.plan} onValueChange={(v) => setForm({ ...form, plan: v as SubscriptionPlan })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{PLANS.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2"><Label>حالة الاشتراك</Label>
                <Select value={form.subscriptionStatus} onValueChange={(v) => setForm({ ...form, subscriptionStatus: v as SubscriptionStatus })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2"><Label>تاريخ التجديد</Label><Input type="date" value={form.renewalDate} onChange={(e) => setForm({ ...form, renewalDate: e.target.value })} /></div>
            </div>
            <Button onClick={save}>حفظ</Button>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">الباقات المتاحة</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {PLANS.map((p) => {
                const f = planFeatures[p];
                const current = form.plan === p;
                return (
                  <div key={p} className={`glass-card rounded-xl p-6 border-2 ${current ? "border-primary" : f.color}`}>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-heading font-bold text-xl">{p}</h4>
                      {current && <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">حالى</span>}
                    </div>
                    <p className="text-2xl font-heading font-bold text-primary mb-4">{f.price}</p>
                    <ul className="space-y-2 mb-6">
                      {f.perks.map(perk => <li key={perk} className="text-sm text-muted-foreground flex items-start gap-2"><span className="text-success">✓</span>{perk}</li>)}
                    </ul>
                    <Button disabled={current} onClick={() => changePlan(p)} className="w-full" variant={current ? "outline" : "default"}>
                      {current ? "باقتك الحالية" : "تحويل إلى هذه الباقة"}
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </CompanyShell>
  );
};

export default CompanySettings;
