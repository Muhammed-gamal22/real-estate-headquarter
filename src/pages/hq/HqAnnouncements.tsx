import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Plus, Megaphone} from "lucide-react";
import { toast } from "sonner";
import HeaderCard from "@/components/HeaderCard";
import HqAnnouncement from "@/components/hq/HqAnnouncement";
import { useQueries, useQuery } from "@tanstack/react-query";
import { getData } from "@/services/services";
import { Announcement } from "@/types";
import NewAnnouncement from "@/modals/NewAnnouncement";
import useModalStore from "@/store/modal-store";
import EmptyBox from "@/customs/EmptyBox";
import CustomLoader from "@/customs/CustomLoader";

const LEVELS = ["info", "success", "warning", "critical"] as const;
// const AUDIENCES: Announcement["audience"][] = ["الكل", "أساسى", "احترافى", "مؤسسى"];



// const empty = (): Announcement => ({ id: "an_" + hqUid(), title: "", body: "", audience: "الكل", level: "info", createdAt: hqToday(), active: true });

const HqAnnouncements = () => {
  const { data: announcementsRes,isPending } = useQuery({
    queryKey: ["announcements"],
    queryFn: () => getData("/announcements"),
  })
 
 const announcements = announcementsRes?.data || [];
 const {openNewAnnouncementModal,closeEditAnnouncementModal} = useModalStore()
 
  // const [open, setOpen] = useState(false);
  // const [form, setForm] = useState<Announcement>(empty());
  // const [editing, setEditing] = useState(false);
  // const startAdd = () => { setForm(empty()); setEditing(false); setOpen(true); };
  // const startEdit = (a: Announcement) => { setForm(a); setEditing(true); setOpen(true); };
  // const submit = () => {
  //   if (!form.title.trim()) { toast.error("العنوان مطلوب"); return; }
  //   upsertAnnouncement(form);
  //   logActivity({ actor: "Super Admin", action: editing ? "حدّث إعلان" : "نشر إعلان", target: form.title });
  //   toast.success("تم الحفظ");
  //   setOpen(false);
  // };

  return (
    <>
    <HeaderCard title="إعلانات المنصة" subtitle="نشر إعلانات للشركات حسب الباقة" action={
      <Button onClick={() => {
        openNewAnnouncementModal();
        closeEditAnnouncementModal();
      }} className="gap-2"><Plus className="w-4 h-4" />إعلان جديد</Button>
    }/>
       {announcements.length > 0 ? (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {announcements.map((a: Announcement) => {
            return (
                <HqAnnouncement a={a}/>
            )
        })}
       
      </div>):(isPending ? (
          <CustomLoader/>
        ) : announcements.length === 0 && 
        <EmptyBox title="لا توجد إعلانات" icon={<Megaphone className="w-12 h-12" />} />
       )}
      <NewAnnouncement/>
      {/* <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent dir="rtl">
          <DialogHeader><DialogTitle>{editing ? "تعديل إعلان" : "إعلان جديد"}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label>العنوان</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
            <div className="space-y-2"><Label>المحتوى</Label><Textarea rows={4} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>الجمهور المستهدف</Label>
                <Select value={form.audience} onValueChange={(v) => setForm({ ...form, audience: v as any })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{AUDIENCES.map(a => <SelectItem key={a} value={a}>{a}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>المستوى</Label>
                <Select value={form.level} onValueChange={(v) => setForm({ ...form, level: v as any })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{LEVELS.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center gap-2"><Switch checked={form.active} onCheckedChange={(v) => setForm({ ...form, active: v })} /><Label>تفعيل النشر</Label></div>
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

export default HqAnnouncements;
