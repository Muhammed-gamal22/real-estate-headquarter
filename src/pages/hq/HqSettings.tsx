import { useState } from "react";
// import { useHq } from "@/contexts/HqContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Save, Settings as SettingsIcon, ShieldAlert, Mail, Phone, Globe } from "lucide-react";
import { toast } from "sonner";
import HeaderCard from "@/components/HeaderCard";

const HqSettings = () => {
  // const { settings, updateSettings } = useHq();
  // const [form, setForm] = useState(settings);

  // const save = () => { updateSettings(form); toast.success("تم حفظ الإعدادات"); };

  return (
    <>
    <div>adasdasd</div>
    {/* <HeaderCard title="إعدادات المنصة" subtitle="التحكم العام فى منصة SaaS" action={
      <Button onClick={save} className="gap-2"><Save className="w-4 h-4" />حفظ</Button>
    }/>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-lg stat-gradient-blue flex items-center justify-center"><SettingsIcon className="w-5 h-5 text-primary-foreground" /></div>
            <div><h3 className="font-heading font-semibold">المعلومات العامة</h3><p className="text-xs text-muted-foreground">هوية المنصة</p></div>
          </div>
          <div className="space-y-4">
            <div className="space-y-2"><Label>اسم المنصة</Label><Input value={form.platformName} onChange={(e) => setForm({ ...form, platformName: e.target.value })} /></div>
            <div className="space-y-2"><Label className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" />بريد الدعم</Label><Input dir="ltr" value={form.supportEmail} onChange={(e) => setForm({ ...form, supportEmail: e.target.value })} /></div>
            <div className="space-y-2"><Label className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" />هاتف الدعم</Label><Input dir="ltr" value={form.supportPhone} onChange={(e) => setForm({ ...form, supportPhone: e.target.value })} /></div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-lg stat-gradient-green flex items-center justify-center"><Globe className="w-5 h-5 text-primary-foreground" /></div>
            <div><h3 className="font-heading font-semibold">الفوترة والاشتراكات</h3><p className="text-xs text-muted-foreground">القيم الافتراضية للفوترة</p></div>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2"><Label>فترة التجربة (يوم)</Label><Input type="number" value={form.trialDays} onChange={(e) => setForm({ ...form, trialDays: +e.target.value })} /></div>
              <div className="space-y-2"><Label>نسبة الضريبة %</Label><Input type="number" value={form.taxRate} onChange={(e) => setForm({ ...form, taxRate: +e.target.value })} /></div>
            </div>
            <div className="space-y-2"><Label>العملة</Label><Input value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })} /></div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 lg:col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-lg stat-gradient-amber flex items-center justify-center"><ShieldAlert className="w-5 h-5 text-primary-foreground" /></div>
            <div><h3 className="font-heading font-semibold">التحكم بالنظام</h3><p className="text-xs text-muted-foreground">إعدادات حساسة تؤثر على كل الشركات</p></div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted/40 rounded-lg">
              <div><p className="font-medium text-sm">السماح بتسجيل شركات جديدة</p><p className="text-xs text-muted-foreground mt-0.5">إذا تم الإيقاف، لن يقبل النظام تسجيلات جديدة</p></div>
             <div dir="rtl">
             <Switch checked={form.allowSignups} onCheckedChange={(v) => setForm({ ...form, allowSignups: v })} />
             </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
              <div><p className="font-medium text-sm">وضع الصيانة</p><p className="text-xs text-muted-foreground mt-0.5">يوقف وصول كل الشركات مؤقتًا لأعمال الصيانة</p></div>
              <div dir="rtl">
              <Switch checked={form.maintenanceMode} onCheckedChange={(v) => setForm({ ...form, maintenanceMode: v })} />
              </div>
            </div>
          </div>
        </div>
      </div> */}
    </>
  );
};

export default HqSettings;
