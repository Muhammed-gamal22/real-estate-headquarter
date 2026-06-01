import { DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import ModalLayout from "@/Layouts/ModalLayout";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import useModalStore from "@/store/modal-store";
import { useCompanies } from "@/contexts/CompaniesContext";
import CustomInput from "@/customs/Input";
import { FormProvider, useForm } from "react-hook-form";
import { CompanyFormProps } from "@/types";
import SelectBox from "@/customs/SelectBox";
interface NewCompanyProps{
    editing?:boolean;
}
const NewCompany = ({editing}:NewCompanyProps)=>{
    const isOpen = useModalStore((state)=>state.isOpen);
    const closeModal = useModalStore((state)=>state.closeModal);
    const form = useForm<CompanyFormProps>({
      mode:"onChange",
      defaultValues:{
        company_name:"",
        email:"",
        phone:"",
        address:"",
        plan:"احترافى",
        subscription_status:"تجريبى",
        renewal_date:new Date().toISOString().slice(0, 10),
      }
    });
    const onSubmit = ()=>{
      
    }  
    return <ModalLayout className="max-w-[40%]" open={isOpen} onOpenChange={closeModal}>
            <FormProvider {...form}>
           <form onSubmit={form.handleSubmit(onSubmit)}>
           <DialogHeader className="mb-4">
            <DialogTitle className="text-right">{editing ? "تعديل بيانات الشركة" : "إضافة شركة جديدة"}</DialogTitle>
          </DialogHeader>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CustomInput rules={{required:"اسم الشركة مطلوب"}} placeholder="اسم الشركة" name="company_name" />
            <CustomInput rules={{required:"البريد الإلكترونى مطلوب"}} placeholder="البريد الإلكترونى" name="email" />
            <CustomInput rules={{required:"الهاتف مطلوب"}} placeholder="الهاتف" name="phone" />
            <CustomInput rules={{required:"العنوان مطلوب"}} placeholder="العنوان" name="address" />
            <div className="flex flex-col gap-4">
              <Label>اختر الباقة المناسبة</Label>
            <SelectBox 
              rules={{required:"الباقة مطلوب"}}
              placeholder="الباقة" 
              name="plan" options={[{
              label:"احترافى",
              value:"احترافى"
            },{
              label:"عادى",
              value:"عادى"
            }]} />
            </div>
            <div className="flex flex-col gap-4">
            <Label>اختر حالة الاشتراك</Label>
            <SelectBox 
            rules={{required:"حالة الاشتراك مطلوب"}}
            placeholder="حالة الاشتراك" 
            name="subscription_status" options={[{
              label:"تجريبى",
              value:"تجريبى"
            },{
              label:"متاح",
              value:"متاح"
            }]} />
            </div>
            <div dir="rtl" className="space-y-2 col-span-2">
              <CustomInput rules={{required:"تاريخ التجديد مطلوب"}} placeholder="تاريخ التجديد" name="renewal_date" type="date" />
            </div>
            </div>
          <DialogFooter className="mt-4 gap-4 !justify-start">
            <Button type="button" variant="outline" onClick={() => closeModal()}>إلغاء</Button>
            <Button type="submit">{editing ? "حفظ" : "إضافة"}</Button>
          </DialogFooter>
           </form> 
           </FormProvider>
    </ModalLayout>
}
export default NewCompany; 