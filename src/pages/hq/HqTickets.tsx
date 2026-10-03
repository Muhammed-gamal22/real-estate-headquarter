import { useState, useMemo } from "react";
// import { useCompanies } from "@/contexts/CompaniesContext";
// import { useHq, type Ticket } from "@/contexts/HqContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LifeBuoy, MessageSquare, Send } from "lucide-react";
import { toast } from "sonner";
import HeaderCard from "@/components/HeaderCard";

// const PRIORITIES: Ticket["priority"][] = ["منخفض", "متوسط", "عالى", "حرج"];
// const STATUSES: Ticket["status"][] = ["مفتوحة", "قيد المعالجة", "تم الحل", "مغلقة"];

// const priorityColor: Record<Ticket["priority"], string> = {
//   "منخفض": "bg-muted text-muted-foreground",
//   "متوسط": "bg-info/10 text-info",
//   "عالى": "bg-warning/10 text-warning",
//   "حرج": "bg-destructive/10 text-destructive",
// };
// const statusColor: Record<Ticket["status"], string> = {
//   "مفتوحة": "bg-info/10 text-info border-info/20",
//   "قيد المعالجة": "bg-warning/10 text-warning border-warning/20",
//   "تم الحل": "bg-success/10 text-success border-success/20",
//   "مغلقة": "bg-muted text-muted-foreground border-border",
// };

const HqTickets = () => {
  // const { companies } = useCompanies();
  // const { tickets, updateTicket, logActivity } = useHq();
  // const [selected, setSelected] = useState<Ticket | null>(null);
  const [reply, setReply] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  // const companyName = (id: string) => companies.find(c => c.id === id)?.name ?? "—";
  // const filtered = useMemo(() => tickets.filter(t => {
  //   if (statusFilter !== "all" && t.status !== statusFilter) return false;
  //   if (priorityFilter !== "all" && t.priority !== priorityFilter) return false;
  //   return true;
  // }), [tickets, statusFilter, priorityFilter]);

  // const counts = {
  //   open: tickets.filter(t => t.status === "مفتوحة").length,
  //   progress: tickets.filter(t => t.status === "قيد المعالجة").length,
  //   resolved: tickets.filter(t => t.status === "تم الحل").length,
  // };

  // const reply_ = () => {
  //   if (!selected) return;
  //   updateTicket(selected.id, { status: "قيد المعالجة", assignee: selected.assignee || "Super Admin" });
  //   logActivity({ actor: "Super Admin", action: "ردّ على تذكرة", target: selected.id.toUpperCase(), companyId: selected.companyId });
  //   toast.success("تم إرسال الرد");
  //   setReply("");
  //   setSelected(null);
  // };

  return (
    <>
      <HeaderCard title="الدعم الفنى" subtitle="إدارة تذاكر الشركات والرد عليها" action={
        <Button onClick={() => { }} className="gap-2"><Send className="w-4 h-4" />إرسال الرد</Button>
      } />
      {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
          <div><p className="text-sm text-muted-foreground">مفتوحة</p><p className="text-2xl font-bold mt-1">{counts.open}</p></div>
          <div className="w-11 h-11 rounded-xl stat-gradient-blue flex items-center justify-center"><LifeBuoy className="w-5 h-5 text-primary-foreground" /></div>
        </div>
        <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
          <div><p className="text-sm text-muted-foreground">قيد المعالجة</p><p className="text-2xl font-bold mt-1">{counts.progress}</p></div>
          <div className="w-11 h-11 rounded-xl stat-gradient-amber flex items-center justify-center"><LifeBuoy className="w-5 h-5 text-primary-foreground" /></div>
        </div>
        <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
          <div><p className="text-sm text-muted-foreground">تم الحل</p><p className="text-2xl font-bold mt-1">{counts.resolved}</p></div>
          <div className="w-11 h-11 rounded-xl stat-gradient-green flex items-center justify-center"><LifeBuoy className="w-5 h-5 text-primary-foreground" /></div>
        </div>
      </div> */}
      {/* 
      <div className="glass-card rounded-2xl p-4 mb-5 flex flex-wrap gap-3">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-44"><SelectValue placeholder="الحالة" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">كل الحالات</SelectItem>
            {STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
          <SelectTrigger className="w-44"><SelectValue placeholder="الأولوية" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">كل الأولويات</SelectItem>
            {PRIORITIES.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        {filtered.map(t => (
          <div key={t.id} className="glass-card rounded-2xl p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between flex-wrap gap-3 mb-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center"><MessageSquare className="w-5 h-5 text-primary" /></div>
                <div>
                  <h3 className="font-heading font-semibold">{t.subject}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{companyName(t.companyId)} • {t.category} • {new Date(t.createdAt).toLocaleDateString("ar-SA")}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${priorityColor[t.priority]}`}>{t.priority}</span>
                <Select value={t.status} onValueChange={(v) => updateTicket(t.id, { status: v as Ticket["status"] })}>
                  <SelectTrigger className={`h-8 text-xs border ${statusColor[t.status]}`}><SelectValue /></SelectTrigger>
                  <SelectContent>{STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-3">{t.message}</p>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">{t.assignee ? `مُسند لـ ${t.assignee}` : "غير مُسند"}</span>
              <Button size="sm" variant="outline" onClick={() => setSelected(t)}>الرد على التذكرة</Button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="glass-card rounded-2xl p-10 text-center text-muted-foreground">لا توجد تذاكر</div>}
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent dir="rtl">
          <DialogHeader><DialogTitle>الرد على: {selected?.subject}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="bg-muted/40 rounded-lg p-3 text-sm">{selected?.message}</div>
            <div className="space-y-2"><Label>المُسند إليه</Label><Input value={selected?.assignee ?? ""} onChange={(e) => selected && setSelected({ ...selected, assignee: e.target.value })} placeholder="اسم الموظف" /></div>
            <div className="space-y-2"><Label>نص الرد</Label><Textarea rows={5} value={reply} onChange={(e) => setReply(e.target.value)} placeholder="اكتب الرد..." /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelected(null)}>إلغاء</Button>
            <Button onClick={reply_}>إرسال الرد</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog> */}
    </>
  );
};

export default HqTickets;
