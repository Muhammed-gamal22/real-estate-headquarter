import React, { useEffect } from 'react'
import { a } from 'vitest/dist/chunks/suite.d.FvehnV49.js';
import { Info, CheckCircle2, AlertTriangle, AlertOctagon, Edit, Trash2 } from "lucide-react";
import { Announcement } from '@/types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { deleteData, getData, patchData } from '@/services/services';
import useModalStore from '@/store/modal-store';
import { useAnnouncementDataStore } from '@/store/services/announcement-data-store.';
const levelMeta = {
  info: { color: "bg-info/10 text-info border-info/20", icon: Info },
  success: { color: "bg-success/10 text-success border-success/20", icon: CheckCircle2 },
  warning: { color: "bg-warning/10 text-warning border-warning/20", icon: AlertTriangle },
  critical: { color: "bg-destructive/10 text-destructive border-destructive/20", icon: AlertOctagon },
};
const HqAnnouncement = ({a}: {a: Announcement}) => {
 const meta = levelMeta[a.announce_level];
 const Icon = meta.icon;
 const queryClient = useQueryClient();
 const {setAnnouncement, setSelectedAnnouncementId, selectedAnnouncementId} = useAnnouncementDataStore();
 const {openNewAnnouncementModal, editAnnouncementModal} = useModalStore();
 const {mutate: deleteAnnouncement} = useMutation({
  mutationFn: async () => await deleteData(`/announcements/${a._id}`),
  onSuccess: () => {
    queryClient.invalidateQueries({queryKey: ["announcements"]});
  }
 })

 const {mutate: updateAnnouncement} = useMutation({
  mutationFn: async (data: any) => await patchData(`/announcements/${a._id}`, data),
  onSuccess: () => {
    queryClient.invalidateQueries({queryKey: ["announcements"]});
  }
 })

   const {data:announcementRES} = useQuery({
     queryKey: ['announcements', a._id],
     queryFn: () => getData(`/announcements/${a._id}`),
     enabled: !!a._id
   })
   const announcement = announcementRES?.data || null; 
   useEffect(() => {
    if(announcement?._id && announcement?._id === selectedAnnouncementId) {
      setAnnouncement(announcement);
    }
   }, [announcement?._id,selectedAnnouncementId,announcement])
   
 
  return (
            <div key={a._id} className={`glass-card  rounded-2xl p-5 border ${meta.color}`}>
                    <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-card flex items-center justify-center"><Icon className="w-5 h-5" /></div>
                    <div>
                    <h3 className="font-heading font-semibold">{a.announce_title}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">للجمهور: {a.announce_target_audience_name} • {new Date(a.created_at).toLocaleDateString('ar-SA')}</p>
                    </div>
                </div>
                <div className="flex gap-1">
                <span className={`px-2 py-0.5 rounded-full text-[10px] ${a.is_active ? "bg-success/20 text-success" : "bg-muted text-muted-foreground"}`}>{a.is_active ? "نشط" : "متوقف"}</span>
                    <button onClick={()=>{
                     setSelectedAnnouncementId(a._id);
                     editAnnouncementModal();
                     openNewAnnouncementModal();
                    }} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground">
                    <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => deleteAnnouncement()} className="w-8 h-8 rounded-lg hover:bg-destructive/10 text-destructive flex items-center justify-center">
                    <Trash2  className="w-4 h-4" />
                    </button>
                </div>
             </div>
              <p className="text-sm text-foreground/80 whitespace-normal">{a.announce_description}</p>
           </div>
  )
}

export default HqAnnouncement