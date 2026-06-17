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
import { CompanyFormProps, companyStatus } from "@/types";
import SelectBox from "@/customs/SelectBox";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {postData} from "@/services/services"
import { useCompanyStatusStore } from "@/store/services/company-status-store";
import { useCompanyPackageStore } from "@/store/services/company-package-store";
interface NewCompanyProps{
    editing?:boolean;
}
const NewCompany = ({editing}:NewCompanyProps)=>{
    const isOpen = useModalStore((state)=>state.isOpen);
    const closeModal = useModalStore((state)=>state.closeModal);
    const {statusData} =useCompanyStatusStore()
    const queryClient = useQueryClient()
    const {packageData} =useCompanyPackageStore()
    const {mutate:postCompany} = useMutation({
      mutationFn:(data:CompanyFormProps)=>postData("/companies",data),
      onSuccess:()=>{
        closeModal()
        queryClient.invalidateQueries({queryKey:["companies"]})
      }
    }) 
    const form = useForm<CompanyFormProps>({
      mode:"onChange",
      defaultValues:{
        name:"",
        email:"",
        phone:"",
        address:"",
        package:"1",
        status:"1",
        renewal_date:"",
        akar_number:"",
        client_number:""
      }
    });
    const onSubmit =  async(data:CompanyFormProps)=>{
      await postCompany(data)
    }  
    return <ModalLayout className="max-w-[40%]" open={isOpen} onOpenChange={closeModal}>
          <FormProvider {...form}>
           <form onSubmit={form.handleSubmit(onSubmit)}>
           <DialogHeader className="mb-4">
            <DialogTitle className="text-right">{editing ? "تعديل بيانات الشركة" : "إضافة شركة جديدة"}</DialogTitle>
          </DialogHeader>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CustomInput rules={{required:"اسم الشركة مطلوب"}} placeholder="اسم الشركة" name="name" />
            <CustomInput rules={{required:"البريد الإلكترونى مطلوب"}} placeholder="البريد الإلكترونى" name="email" />
            <CustomInput rules={{required:"الهاتف مطلوب"}} placeholder="الهاتف" name="phone" />
            <CustomInput rules={{required:"العنوان مطلوب"}} placeholder="العنوان" name="address" />
            <CustomInput rules={{required:"عدد العقارات مطلوب"}} placeholder="عدد العقارات" name="akar_number" />
            <CustomInput rules={{required:"عدد العملاء مطلوب"}} placeholder="عدد العملاء" name="client_number" />
            <div className="flex flex-col gap-4">
            <Label>اختر الباقة المناسبة</Label>
            <SelectBox 
              rules={{required:"الباقة مطلوب"}}
              placeholder="الباقة" 
              name="package" options={packageData} />
            </div>
            <div className="flex flex-col gap-4">
            <Label>اختر حالة الاشتراك</Label>
            <SelectBox 
            rules={{required:"حالة الاشتراك مطلوب"}}
            placeholder="حالة الاشتراك" 
            name="status" 
            options={statusData} />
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