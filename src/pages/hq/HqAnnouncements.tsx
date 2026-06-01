import { useState } from "react";
import { useHq, type Announcement, hqUid, hqToday } from "@/contexts/HqContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Plus, Megaphone, Edit, Trash2, Info, CheckCircle2, AlertTriangle, AlertOctagon } from "lucide-react";
import { toast } from "sonner";
import HeaderCard from "@/components/HeaderCard";

const LEVELS = ["info", "success", "warning", "critical"] as const;
const AUDIENCES: Announcement["audience"][] = ["الكل", "أساسى", "احترافى", "مؤسسى"];

const levelMeta = {
  info: { color: "bg-info/10 text-info border-info/20", icon: Info },
  success: { color: "bg-success/10 text-success border-success/20", icon: CheckCircle2 },
  warning: { color: "bg-warning/10 text-warning border-warning/20", icon: AlertTriangle },
  critical: { color: "bg-destructive/10 text-destructive border-destructive/20", icon: AlertOctagon },
};

const empty = (): Announcement => ({ id: "an_" + hqUid(), title: "", body: "", audience: "الكل", level: "info", createdAt: hqToday(), active: true });

const HqAnnouncements = () => {
  const { announcements, upsertAnnouncement, deleteAnnouncement, logActivity } = useHq();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Announcement>(empty());
  const [editing, setEditing] = useState(false);

  const startAdd = () => { setForm(empty()); setEditing(false); setOpen(true); };
  const startEdit = (a: Announcement) => { setForm(a); setEditing(true); setOpen(true); };
  const submit = () => {
    if (!form.title.trim()) { toast.error("العنوان مطلوب"); return; }
    upsertAnnouncement(form);
    logActivity({ actor: "Super Admin", action: editing ? "حدّث إعلان" : "نشر إعلان", target: form.title });
    toast.success("تم الحفظ");
    setOpen(false);
  };

  return (
    <>
    <HeaderCard title="إعلانات المنصة" subtitle="نشر إعلانات للشركات حسب الباقة" action={
      <Button onClick={startAdd} className="gap-2"><Plus className="w-4 h-4" />إعلان جديد</Button>
    }/>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {announcements.map(a => {
          const meta = levelMeta[a.level];
          const Icon = meta.icon;
          return (
            <div key={a.id} className={`glass-card rounded-2xl p-5 border ${meta.color}`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-card flex items-center justify-center"><Icon className="w-5 h-5" /></div>
                  <div>
                    <h3 className="font-heading font-semibold">{a.title}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">للجمهور: {a.audience} • {a.createdAt}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] ${a.active ? "bg-success/20 text-success" : "bg-muted text-muted-foreground"}`}>{a.active ? "نشط" : "متوقف"}</span>
                  <button onClick={() => startEdit(a)} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground"><Edit className="w-4 h-4" /></button>
                  <button onClick={() => { if (confirm("حذف الإعلان؟")) { deleteAnnouncement(a.id); toast.success("تم الحذف"); } }} className="w-8 h-8 rounded-lg hover:bg-destructive/10 text-destructive flex items-center justify-center"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
              <p className="text-sm text-foreground/80">{a.body}</p>
            </div>
          );
        })}
        {announcements.length === 0 && <div className="glass-card rounded-2xl p-10 text-center text-muted-foreground lg:col-span-2"><Megaphone className="w-8 h-8 mx-auto mb-2 opacity-40" />لا توجد إعلانات</div>}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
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
      </Dialog>
    </>
  );
};

export default HqAnnouncements;
