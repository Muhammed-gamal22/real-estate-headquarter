import { DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import ModalLayout from "@/Layouts/ModalLayout";
import { Button } from "@/components/ui/button";
import useModalStore from "@/store/modal-store";
import CustomInput from "@/customs/Input";
import { FormProvider, useForm } from "react-hook-form";
import { CompanyFormProps, CompanyPackage, companyStatus } from "@/types";
import SelectBox from "@/customs/SelectBox";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getData, patchData, postData, putData } from "@/services/services"
import { useCompanyStatusStore } from "@/store/services/company-status-store";
import { useCompanyPackageStore } from "@/store/services/company-package-store";
import { useEffect } from "react";
interface NewCompanyProps {
  editing?: boolean;
  companyId?: string;
}
const NewCompany = ({ editing, companyId }: NewCompanyProps) => {
  const isOpen = useModalStore((state) => state.isOpen);
  const closeModal = useModalStore((state) => state.closeModal);
  const { statusData } = useCompanyStatusStore()
  const queryClient = useQueryClient()
  const { packageData } = useCompanyPackageStore()
  const { data: companyRes } = useQuery({
    enabled: editing || !!companyId,
    queryKey: ["companies", companyId],
    queryFn: () => getData(`/companies/${companyId}`)
  })
  const company = companyRes?.data?.company

  const { mutate: postCompany } = useMutation({
    mutationFn: (data: CompanyFormProps) => postData("/companies", data),
    onSuccess: () => {
      closeModal()
      queryClient.invalidateQueries({ queryKey: ["companies"] })
    }
  })
  const { mutate: editCompany } = useMutation({
    mutationFn: (data: CompanyFormProps) => patchData(`/companies/${companyId}`, data),
    onSuccess: () => {
      closeModal()
      queryClient.invalidateQueries({ queryKey: ["companies"] })
    }
  })

  const form = useForm<CompanyFormProps>({
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      package: "أساسى",
      status: "1",
      renewal_date: "",
      location: {
        lng: "",
        lat: ""
      },
      akar_number: "",
      client_number: "",
      commercial_register: 0
    }
  });
  const onSubmit = async (data: CompanyFormProps) => {
    if (editing) {

      await editCompany(data)
    } else {
      await postCompany(data)
    }
  }
  useEffect(() => {
    if (editing) {
      form.reset({
        name: company?.name || "",
        email: company?.email || "",
        phone: company?.phone || "",
        address: company?.address || "",
        package: company?.package || "1",
        status: company?.status || "1",
        renewal_date: company?.renewal_date || "",
        location: {
          lng: company?.location?.lng || "",
          lat: company?.location?.lat || ""
        },
        akar_number: company?.akar_number || "",
        client_number: company?.client_number || "",
        commercial_register: company?.commercial_register || 0
      })
    } else {
      form.reset({
        name: "",
        email: "",
        phone: "",
        address: "",
        package: "أساسى",
        status: "1",
        renewal_date: "",
        location: {
          lng: "",
          lat: ""
        },
        akar_number: "",
        client_number: "",
        commercial_register: 0
      })
    }
  }, [editing, company])
  return <ModalLayout className="max-w-[40%]" open={isOpen} onOpenChange={closeModal}>
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <DialogHeader className="mb-4">
          <DialogTitle className="text-right">{editing ? "تعديل بيانات الشركة" : "إضافة شركة جديدة"}</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <CustomInput rules={{ required: "اسم الشركة مطلوب" }} placeholder="اسم الشركة" name="name" />
          <CustomInput
            rules={{
              required: "البريد الإلكتروني مطلوب",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "البريد الإلكتروني غير صحيح",
              },
            }}
            placeholder="البريد الإلكترونى" name="email" />
          <CustomInput type="tel"
            rules={{
              required: "رقم الهاتف مطلوب",
              pattern: {
                value: /^\+?[1-9]\d{7,14}$/,
                message: "رقم الهاتف غير صحيح",
              },
            }}
            placeholder="الهاتف" name="phone" />
          <CustomInput rules={{ required: "السجل التجارى مطلوب" }}
            type="number" placeholder="السجل التجارى"
            name="commercial_register" />
          <div className="col-span-2">
            <CustomInput rules={{ required: "العنوان مطلوب" }} placeholder="العنوان" name="address" />
          </div>
          <CustomInput type="number" rules={{ required: "خط الطول مطلوب" }} placeholder="خط الطول" name="location.lng" />
          <CustomInput type="number" rules={{ required: "خط العرض مطلوب" }} placeholder="خط العرض" name="location.lat" />
          <CustomInput rules={{ required: "عدد العقارات مطلوب" }} type="number" placeholder="عدد العقارات" name="akar_number" />
          <CustomInput rules={{ required: "عدد العملاء مطلوب" }} type="number" placeholder="عدد العملاء" name="client_number" />
          <div className="flex flex-col gap-4">
            <Label>اختر الباقة المناسبة</Label>
            <SelectBox
              rules={{ required: "الباقة مطلوب" }}
              placeholder="الباقة"
              name="package"
              options={packageData.map((pkg) => ({ value: pkg, label: pkg }))}
            />
          </div>
          <div className="flex flex-col gap-4">
            <Label>اختر حالة الاشتراك</Label>
            <SelectBox
              rules={{ required: "حالة الاشتراك مطلوب" }}
              placeholder="حالة الاشتراك"
              name="status"
              options={statusData} />
          </div>
          <div dir="rtl" className="space-y-2 col-span-2">
            <CustomInput

              rules={{
                required: "تاريخ البدء/التجديد مطلوب", validate: (value) => {
                  if (!value) return true;

                  const selectedDate = new Date(value);
                  const today = new Date();

                  selectedDate.setHours(0, 0, 0, 0);
                  today.setHours(0, 0, 0, 0);

                  return (
                    selectedDate >= today ||
                    "تاريخ بدء الشركة لا يمكن أن يكون في الماضي"
                  );
                }
              }}
              placeholder={"تاريخ البدء/التجديد"}
              name="renewal_date"
              type="date" />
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