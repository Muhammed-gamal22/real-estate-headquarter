import { DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import SelectBox from '@/customs/SelectBox';
import { FormProvider, useForm } from 'react-hook-form';
import { useCompanyStore } from '@/store/services/companies-store';
import useModalStore from '@/store/modal-store';
import { useCompanyPackageStore } from '@/store/services/company-package-store';
import ModalLayout from '@/Layouts/ModalLayout';
import CustomInput from '@/customs/Input';
import { useInvoiceStatusStore } from '@/store/services/invoice-status-store';
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postData } from "@/services/services";
import { useEffect } from "react";
const NewInvoice = () => {
    const {companies} = useCompanyStore()
    const {closeInvoiceModal,isInvoiceModalOpen} = useModalStore()
    const {packageData} = useCompanyPackageStore()
    const {statusData} = useInvoiceStatusStore()
    const queryClient = useQueryClient()
    const {mutate: createInvoice} = useMutation({
         mutationFn: async (data:any) => await postData('/invoices', data),
         onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['invoices']})
            closeInvoiceModal()
         }
    })
    const form = useForm({
        defaultValues: {
            invoice_id: '',
            company_name: '',
            package: '',
            amount: 0,
            issue_date: '',
            due_date: '',
            status: '',
        }
    });
    


    const onSubmit = async (data: any) => {
        await createInvoice(data)
    }
  return (
    <ModalLayout className='w-[30%]' open={isInvoiceModalOpen} onOpenChange={closeInvoiceModal}>
        <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle className='text-right'>إنشاء فاتورة جديدة</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="space-y-2">
            <Label>الشركة</Label>
            <SelectBox
              options={companies.map((company) => ({ value: company, label: company }))}
              rules={{required: "الشركة مطلوبة"}}
              name="company_name"
              placeholder="الشركة"
            />
            </div>
            <div className="grid grid-cols-2 gap-3">
            <div className="space-y-3">
            <Label>الباقة</Label>
            <SelectBox
              options={packageData.map((packageItem) => ({ 
                value: packageItem.value, 
                label: packageItem.label
              }))}
              rules={{required: "الباقة مطلوبة"}}
              name="package"
              placeholder="الباقة"
            />
            </div>
             <div>
              <Label>القيمة (ر.س)</Label>
              <CustomInput
              name="amount"
              rules={{required: "القيمة مطلوبة"}}
              type="number"
            />
             </div>
             <div>
              <Label>تاريخ الإصدار</Label>
             <CustomInput
              name="issue_date"
              max={new Date().toISOString().split("T")[0]}
              rules={{
                required: "تاريخ الإصدار مطلوب",
                validate: (value) => {
                  if (!value) return true;

                  const selectedDate = new Date(value);
                  const today = new Date();
                  selectedDate.setHours(0, 0, 0, 0);
                  today.setHours(0, 0, 0, 0);

                  return (
                    selectedDate <= today ||
                    "تاريخ الإصدار لا يمكن أن يكون في المستقبل"
                  );
                },
              }}
              type="date"
            />
             </div>
             <div>
              <Label>تاريخ الاستحقاق</Label>
              <CustomInput
              name="due_date"
               rules={{
              required: "تاريخ الاستحقاق مطلوب",
              validate: (value) => {
                const issueDate = form.getValues("issue_date");

                if (!issueDate || !value) return true;
                if(!value?.trim()) return {message: "تاريخ الاستحقاق مطلوب"};

                return (
                  new Date(value) >= new Date(issueDate) ||
                  "تاريخ الاستحقاق يجب أن يكون بعد تاريخ الإصدار"
                );
              },
            }}
              type="date"
            />
             </div>
              {/* <div className="space-y-2"><Label>القيمة (ر.س)</Label><Input type="number" value={""} onChange={(e) => {}} /></div>
              <div className="space-y-2"><Label>تاريخ الإصدار</Label><Input type="date" value={""} onChange={(e) => {}} /></div>
              <div className="space-y-2"><Label>تاريخ الاستحقاق</Label><Input type="date" value={""} onChange={(e) => {}} /></div> */}
            </div>
            <div className="space-y-2">
              <Label>الحالة</Label>
              <SelectBox
              options={statusData.map((statusItem) => {
                return {
                  value: statusItem,
                  label: statusItem
                }
              })}
              rules={{required: "الحالة مطلوبة"}}
              name="status"
              placeholder="الحالة"
            />
            </div>
          </div>
          <DialogFooter className='mt-4 flex gap-4'>
            <Button variant="outline" onClick={() => {}}>إلغاء</Button>
            <Button type="submit">إصدار</Button>
          </DialogFooter>
          </form>
          </FormProvider>
        </ModalLayout>
  )
}

export default NewInvoice