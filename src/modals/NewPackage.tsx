import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { CustomCheckbox } from "@/customs/CustomCheckbox";
import CustomInput from "@/customs/Input";
import ModalLayout from "@/Layouts/ModalLayout";
import { getData, patchData, postData } from "@/services/services";
import useModalStore from "@/store/modal-store";
import { usePackageDataStore } from "@/store/services/package-data-store";
import { Package } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { useFieldArray } from "react-hook-form";
const NewPackage = () => {
  const queryClient = useQueryClient()
  const { isEditPackageModalOpen, closeEditPackageModal } = useModalStore()
  const { packageData, selectedPackageId } = usePackageDataStore()
  const {
    isNewPackageModalOpen,
    closeNewPackageModal,
  } = useModalStore()
  const { mutate: createPackage } = useMutation({
    mutationFn: (data: Package) => postData("/all-packages", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["all-packages"] })
      closeNewPackageModal()
    }
  })
  const { mutate: updatePackage } = useMutation({
    mutationFn: (data: Package) => patchData(`/all-packages/${selectedPackageId}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["all-packages"] })
      closeEditPackageModal()
      closeNewPackageModal()
    }
  })
  const methods = useForm<Package>({
    mode: "onChange",
    defaultValues: {
      package_name: "",
      package_price: 0,
      number_of_users: "",
      number_of_properties: "",
      features: [],
      most_popular: false
    }
  })
  const { control } = methods;
  const { fields, append, remove } = useFieldArray({
    control,
    name: "features",
  });

  useEffect(() => {
    if (isEditPackageModalOpen) return;

    if (fields.length === 0) {
      append("");
    }
  }, [fields.length, isEditPackageModalOpen]);

  useEffect(() => {
    if (isEditPackageModalOpen && selectedPackageId === packageData?._id) {
      methods.reset({
        package_name: packageData.package_name || "",
        package_price: packageData.package_price || 0,
        number_of_users: packageData.number_of_users || "",
        number_of_properties: packageData.number_of_properties || "",
        features: packageData.features || [""],
        most_popular: packageData.most_popular || false
      });
    } else {
      methods.reset({
        package_name: "",
        package_price: 0,
        number_of_users: "",
        number_of_properties: "",
        features: [""],
        most_popular: false
      });
    }
  }, [isEditPackageModalOpen, packageData?._id]);
  const onSubmit = async (data: Package) => {
    if (isEditPackageModalOpen) {
      await updatePackage(data)
    } else {
      await createPackage(data)
    }
  }

  return (
    <ModalLayout className="w-[40%]" open={isNewPackageModalOpen} onOpenChange={closeNewPackageModal}>
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>{isEditPackageModalOpen ?
              "تعديل الباقة" : "باقة جديدة"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>اسم الباقة</Label>
              <CustomInput
                rules={{ required: "اسم الباقة مطلوب" }}
                name="package_name"
                type="text"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-2">
                <Label>السعر/شهر</Label>
                <CustomInput
                  rules={{ required: "سعر الباقة مطلوب" }}
                  name="package_price"
                  type="number"
                />
              </div>
              <div className="space-y-2">
                <Label>حد العقارات</Label>
                <CustomInput
                  rules={{ required: "عدد العقارات مطلوب" }}
                  name="number_of_properties"
                  type="string"
                />
              </div>
              <div className="space-y-2">
                <Label>حد المستخدمين</Label>
                <CustomInput
                  rules={{ required: "عدد المستخدمين مطلوب" }}
                  name="number_of_users"
                  type="string"
                />
              </div>

            </div>
            <div className={`space-y-2 ${!fields.length ? "flex items-center justify-between  w-full" : ""}`}>
              <Label>المزايا</Label>
              <div className="w-full">
                {fields.map((field, index) => (
                  <div key={field.id} className="flex  justify-between w-full  items-center gap-2">
                    <CustomInput
                      name={`features.${index}`}
                      type="text"
                      rules={{ required: "اضافة ميزة واحدة على الافل" }}
                    />

                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="destructive"
                        onClick={() => remove(index)}
                      >
                        حذف
                      </Button>
                    </div>
                  </div>
                ))}

              </div>
              <Button
                className="disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!!methods.formState.errors.features}
                type="button"
                onClick={() => {
                  append("");
                }}
              >
                إضافة ميزة
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <CustomCheckbox
                placeholder="باقة مميزة (الأكثر طلبًا)"
                name="most_popular"
                type="checkbox"
              />
            </div>
            <DialogFooter className="gap-4">
              <Button type="button" variant="outline" onClick={() => {
                closeNewPackageModal()

              }}>إلغاء</Button>
              <Button type="submit">{isEditPackageModalOpen ? "تعديل" : "اضافة"}</Button>
            </DialogFooter>
          </div>

        </form>
      </FormProvider>
    </ModalLayout>
  )
}

export default NewPackage