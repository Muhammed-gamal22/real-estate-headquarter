import { useState } from "react";
// import { useHq, type Plan, hqUid } from "@/contexts/HqContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Check, Star, PackageOpen } from "lucide-react";
import { toast } from "sonner";
import HeaderCard from "@/components/HeaderCard";
import HqPlan from "@/components/hq/HqPlan";
import { useQuery } from "@tanstack/react-query";
import { getData } from "@/services/services";
import NewPackage from "@/modals/NewPackage";
import useModalStore from "@/store/modal-store";
import CustomLoader from "@/customs/CustomLoader";
import EmptyBox from "@/customs/EmptyBox";

const HqPlans = () => {
  const {openNewPackageModal,closeEditPackageModal} = 
  useModalStore()
  const  { data: dataRes,isPending } = useQuery({
    queryKey: ["all-packages"],
    queryFn: () => getData("/all-packages")
  })
  const plans = dataRes?.data || []

  return (
    <>
    <HeaderCard title="إدارة الباقات" 
    subtitle="تخصيص باقات الاشتراك والمزايا" action={
      <Button onClick={()=>{
        closeEditPackageModal()
        openNewPackageModal()
      }}  
       className="gap-2"><Plus className="w-4 h-4" />باقة جديدة
      </Button>
    }/>
    
      {plans.length > 0?(<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {plans.map(p => (
           <HqPlan key={p.id} pack={p} />
        ))}
      </div>):isPending?<CustomLoader/>:plans.length === 0?(<EmptyBox 
      title="لا توجد باقات حاليا" 
      icon={<PackageOpen className="w-12 h-12" />} 
      />):null}
      <NewPackage/>
{/* 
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
      </Dialog> */}
    </>
  );
};

export default HqPlans;
