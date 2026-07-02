import { useMemo, useState } from "react";
// import { useHq } from "@/contexts/HqContext";
// import { useCompanies } from "@/contexts/CompaniesContext";
import { Input } from "@/components/ui/input";
import { Activity, Search } from "lucide-react";
import HeaderCard from "@/components/HeaderCard";

const HqActivity = () => {
  // const { activity } = useHq();
  // const { companies } = useCompanies();
  const [q, setQ] = useState("");

  // const companyName = (id?: string) => id ? companies.find(c => c.id === id)?.name ?? "—" : "—";
  // const filtered = useMemo(() => activity.filter(a => {
  //   if (!q) return true;
  //   return [a.actor, a.action, a.target, companyName(a.companyId)].some(x => x.includes(q));
  // }), [activity, q, companies]);

  return (
    <>
    <HeaderCard title="سجل النشاط" subtitle="تتبع كل العمليات التى تمت على المنصة"/>
      <div className="glass-card rounded-2xl p-4 mb-5">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="بحث فى السجل..." className="pr-10" />
        </div>
      </div>

      {/* <div className="glass-card rounded-2xl p-5">
        <div className="space-y-1 relative">
          {filtered.map((a, i) => (
            <div key={a.id} className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted/40 transition-colors">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0"><Activity className="w-4 h-4 text-primary" /></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm">
                  <span className="font-medium">{a.actor}</span>
                  <span className="text-muted-foreground"> {a.action} </span>
                  <span className="font-medium">{a.target}</span>
                  {a.companyId && <span className="text-xs text-muted-foreground"> • {companyName(a.companyId)}</span>}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{new Date(a.at).toLocaleString("ar-SA")}</p>
              </div>
            </div>
          ))}
          {filtered.length === 0 && <p className="text-center text-muted-foreground py-10">لا توجد عمليات</p>}
        </div>
      </div> */}
    </>
  );
};

export default HqActivity;
