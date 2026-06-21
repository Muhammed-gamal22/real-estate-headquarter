import { Button } from '@/components/ui/button'
import { DialogFooter, DialogHeader } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import CustomTextarea from '@/customs/CustomTextarea'
import CustomInput from '@/customs/Input'
import SelectBox from '@/customs/SelectBox'
import ModalLayout from '@/Layouts/ModalLayout'
import { getData, patchData, postData } from '@/services/services'
import useModalStore from '@/store/modal-store'
import { Announcement } from '@/types'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { FormProvider, useForm } from 'react-hook-form'
import { useEffect } from 'react'
import { useAnnouncementDataStore } from '@/store/services/announcement-data-store.'

const NewAnnouncement = () => {
 const queryClient = useQueryClient()
 const {announcement,selectedAnnouncementId} =useAnnouncementDataStore()
 const {closeNewAnnouncementModal,isNewAnnouncementModalOpen,isEditAnnouncementModalOpen} = useModalStore()
  const methods = useForm({
    defaultValues: {
    announce_title:"",
    announce_description:"",
    announce_target_audience:"",
    announce_level:"",
    is_active:false,
    }
  })


  const { mutate: createAnnouncement } = useMutation({
    mutationFn: (data:any) => postData("/announcements", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['announcements'] })
      closeNewAnnouncementModal()
    }
  })
     const {mutate: updateAnnouncement} = useMutation({
      mutationFn: async (data: any) => await patchData(`/announcements/${selectedAnnouncementId}`, data),
      onSuccess: () => {
        queryClient.invalidateQueries({queryKey: ["announcements"]});
        closeNewAnnouncementModal()
      }
     })
     const onSubmit = async (data:Announcement) => {
        if(isEditAnnouncementModalOpen && selectedAnnouncementId) {
          await updateAnnouncement(data)
        }else {
          await createAnnouncement(data)
        }
     }
     const {data:levelsRES} = useQuery({
      queryKey: ['announcements/levels'],
      queryFn: ()=>getData("/announcements/levels")
     })
     const {data:packagesRES} = useQuery({
      queryKey: ['packages'],
      queryFn: ()=>getData("/packages")
     })
  
     const levels = levelsRES?.data || []
     const packages = packagesRES?.data?.packages || []

     useEffect(() => {
      if(announcement?._id === selectedAnnouncementId && isEditAnnouncementModalOpen) {
       methods.reset({
        announce_title:announcement.announce_title,
        announce_description:announcement.announce_description,
        announce_target_audience:announcement.announce_target_audience,
        announce_level:announcement.announce_level,
        is_active:announcement.is_active,
       })
      }else {
        methods.reset({
          announce_title:"",
          announce_description:"",
          announce_target_audience:"",
          announce_level:"",
          is_active:false,
        })
      }
      
     }, [announcement?._id ,  isEditAnnouncementModalOpen])
     
  return (
    <ModalLayout className='w-[40%]' open={isNewAnnouncementModalOpen} onOpenChange={closeNewAnnouncementModal}>
        <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          <DialogHeader> 
            {/* <DialogTitle>{editing ? "تعديل إعلان" : "إعلان جديد"}</DialogTitle> */}
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
                <CustomInput 
                placeholder='العنوان' 
                rules={{required:"العنوان مطلوب"}} 
                name="announce_title"
                />
            </div>
            <div className="space-y-2">
                <CustomTextarea
                rows={4}
                placeholder='المحتوى' 
                rules={{required:"المحتوى مطلوب"}} 
                name="announce_description"
                />
           </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <SelectBox
                options={packages.map((pkg:any) => ({value: pkg.value, label: pkg.label}))}
                placeholder='الجمهور المستهدف'
                name="announce_target_audience"
                rules={{required:"الجمهور المستهدف مطلوب"}}
                />
              </div>
              <div className="space-y-2">
                <SelectBox
                options={levels.map((level:any) => ({value: level, label: level}))}
                placeholder='المستوى'
                name="announce_level"
                rules={{required:"المستوى مطلوب"}}
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
                <Switch
                checked={methods.watch("is_active")} 
                onCheckedChange={(v) => methods.setValue("is_active", v)} />
                <Label>تفعيل النشر</Label>
            </div>
          </div>
          <DialogFooter className='gap-2'>
            <Button onClick={closeNewAnnouncementModal} variant="outline">إلغاء</Button>
            <Button type="submit">حفظ</Button>
          </DialogFooter>
            </form>
          </FormProvider>
        
      </ModalLayout>
  )
}

export default NewAnnouncement