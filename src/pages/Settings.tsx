import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, Globe, Bell, Shield, Palette } from "lucide-react";

const Settings = () => {
  return (
    <div className="min-h-screen bg-background font-body">
      <DashboardSidebar />
      <main className="mr-64 p-6 lg:p-8 transition-all duration-300">
        <DashboardHeader />
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-heading font-bold text-foreground">الإعدادات</h2>
            <p className="text-sm text-muted-foreground mt-1">إدارة إعدادات المنصة</p>
          </div>

          <Tabs defaultValue="general" dir="rtl">
            <TabsList className="flex-wrap">
              <TabsTrigger value="general" className="gap-2"><Building2 className="w-4 h-4" />عام</TabsTrigger>
              <TabsTrigger value="notifications" className="gap-2"><Bell className="w-4 h-4" />الإشعارات</TabsTrigger>
              <TabsTrigger value="security" className="gap-2"><Shield className="w-4 h-4" />الأمان</TabsTrigger>
              <TabsTrigger value="appearance" className="gap-2"><Palette className="w-4 h-4" />المظهر</TabsTrigger>
            </TabsList>

            <TabsContent value="general">
              <div className="glass-card rounded-xl p-6 space-y-6">
                <h3 className="font-heading font-semibold text-foreground text-lg">معلومات الشركة</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>اسم الشركة</Label>
                    <Input defaultValue="شركة عقاري للتطوير العقاري" />
                  </div>
                  <div className="space-y-2">
                    <Label>البريد الإلكتروني</Label>
                    <Input defaultValue="info@aqari.sa" type="email" />
                  </div>
                  <div className="space-y-2">
                    <Label>رقم الهاتف</Label>
                    <Input defaultValue="+966 11 234 5678" dir="ltr" />
                  </div>
                  <div className="space-y-2">
                    <Label>السجل التجاري</Label>
                    <Input defaultValue="1010123456" dir="ltr" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label>العنوان</Label>
                    <Input defaultValue="الرياض، حي العليا، طريق الملك فهد" />
                  </div>
                </div>
                <Button>حفظ التغييرات</Button>
              </div>
            </TabsContent>

            <TabsContent value="notifications">
              <div className="glass-card rounded-xl p-6 space-y-6">
                <h3 className="font-heading font-semibold text-foreground text-lg">إعدادات الإشعارات</h3>
                <div className="space-y-4">
                  {[
                    { label: "إشعارات العملاء الجدد", desc: "تلقي إشعار عند إضافة عميل محتمل جديد", default: true },
                    { label: "إشعارات المبيعات", desc: "تلقي إشعار عند إتمام صفقة بيع", default: true },
                    { label: "إشعارات البريد الإلكتروني", desc: "إرسال ملخص يومي بالبريد الإلكتروني", default: false },
                    { label: "إشعارات SMS", desc: "إرسال رسائل نصية للتنبيهات الهامة", default: false },
                    { label: "إشعارات التقارير", desc: "تلقي تقرير أسبوعي تلقائي", default: true },
                  ].map(item => (
                    <div key={item.label} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div>
                        <p className="text-sm font-medium text-foreground">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                      <Switch defaultChecked={item.default} />
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="security">
              <div className="glass-card rounded-xl p-6 space-y-6">
                <h3 className="font-heading font-semibold text-foreground text-lg">إعدادات الأمان</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>كلمة المرور الحالية</Label>
                    <Input type="password" placeholder="********" />
                  </div>
                  <div />
                  <div className="space-y-2">
                    <Label>كلمة المرور الجديدة</Label>
                    <Input type="password" placeholder="كلمة مرور جديدة" />
                  </div>
                  <div className="space-y-2">
                    <Label>تأكيد كلمة المرور</Label>
                    <Input type="password" placeholder="تأكيد كلمة المرور" />
                  </div>
                </div>
                <div className="space-y-4 pt-4 border-t border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">المصادقة الثنائية (2FA)</p>
                      <p className="text-xs text-muted-foreground">تفعيل طبقة أمان إضافية</p>
                    </div>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">تسجيل الخروج التلقائي</p>
                      <p className="text-xs text-muted-foreground">بعد 30 دقيقة من عدم النشاط</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
                <Button>تحديث الأمان</Button>
              </div>
            </TabsContent>

            <TabsContent value="appearance">
              <div className="glass-card rounded-xl p-6 space-y-6">
                <h3 className="font-heading font-semibold text-foreground text-lg">المظهر والتخصيص</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <div>
                      <p className="text-sm font-medium text-foreground">الوضع الداكن</p>
                      <p className="text-xs text-muted-foreground">تفعيل المظهر الداكن</p>
                    </div>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <div>
                      <p className="text-sm font-medium text-foreground">شريط جانبي مدمج</p>
                      <p className="text-xs text-muted-foreground">تصغير الشريط الجانبي تلقائياً</p>
                    </div>
                    <Switch />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground mb-3">اللون الرئيسي</p>
                    <div className="flex gap-3">
                      {["bg-[hsl(215,80%,52%)]", "bg-[hsl(152,60%,42%)]", "bg-[hsl(280,60%,55%)]", "bg-[hsl(30,85%,55%)]", "bg-[hsl(0,72%,51%)]"].map((color, i) => (
                        <button key={i} className={`w-8 h-8 rounded-full ${color} ${i === 0 ? "ring-2 ring-offset-2 ring-primary" : ""}`} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Settings;
