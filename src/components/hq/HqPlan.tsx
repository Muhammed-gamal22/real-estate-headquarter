import { deleteData, getData } from '@/services/services';
import useModalStore from '@/store/modal-store';
import { Package } from '@/types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Check, Edit, Star, Trash2 } from 'lucide-react';
import React, { useEffect } from 'react'
import { usePackageDataStore } from '@/store/services/package-data-store'

const HqPlan = ({ pack }: { pack: Package }) => {
    const queryClient = useQueryClient();
    const { editPackageModal,openNewPackageModal } = useModalStore()
    const { setPackageData,setSelectedPackageId,selectedPackageId } = usePackageDataStore()
    
    const { mutate } = useMutation({
        mutationFn: (id: string) => deleteData(`all-packages/${id}`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['all-packages'] });
        },
    }) 
     const {data:packRes} = useQuery({
        enabled: !!pack._id,
        staleTime: 0,
        gcTime: 0,
        queryKey:["all-packages",pack._id],
        queryFn:()=>getData(`/all-packages/${pack._id}`)
    })
    const packageData = packRes?.data || null;

    useEffect(()=>{
        if(pack?._id && pack?._id === selectedPackageId){
            setPackageData(packageData)
        }
    },[pack?._id,selectedPackageId,packageData])
    
  return (
       <div key={pack._id} className={`glass-card rounded-2xl p-6 relative 
           ${pack.most_popular ? "ring-2 ring-primary" : ""}`}>
            {pack.most_popular && (
              <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center gap-1">
                <Star className="w-3 h-3" />الأكثر طلبًا
              </div>
            )}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-heading font-bold">{pack.package_name}</h3>
                <p className="text-3xl font-bold mt-2">{pack.package_price} <span className="text-sm font-normal text-muted-foreground">ر.س/شهر</span></p>
              </div>
              <div className="flex gap-1">
                <button onClick={()=>{
                  setSelectedPackageId(pack._id)
                  editPackageModal()
                  openNewPackageModal()
                }} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground">
                    <Edit className="w-4 h-4" />
                  </button>
                <button onClick={() => mutate(pack._id)} className="w-8 h-8 rounded-lg hover:bg-destructive/10 text-destructive flex items-center justify-center">
                    <Trash2 className="w-4 h-4" />
                  </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4 text-center">
              <div className="bg-muted/50 rounded-lg py-2"><p className="text-xs text-muted-foreground">حد العقارات</p><p className="font-bold">{pack.number_of_properties === 9999 ? "غير محدود" : pack.number_of_properties}</p></div>
              <div className="bg-muted/50 rounded-lg py-2"><p className="text-xs text-muted-foreground">حد المستخدمين</p><p className="font-bold">{pack.number_of_users}</p></div>
            </div>
            <ul className="space-y-2">
              {pack.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <Check className="w-4 h-4 text-success shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
  )
}

export default HqPlan