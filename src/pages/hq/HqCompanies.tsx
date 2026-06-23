import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useHq } from "@/contexts/HqContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Edit, Loader, Plus, Power, PowerOff, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import HeaderCard from "@/components/HeaderCard";
import NewCompany from "@/modals/NewCompany";
import useModalStore from "@/store/modal-store";
import CustomTable from "@/customs/CustomTable";
import { ColumnDef } from "@tanstack/react-table";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteData, getData, patchData } from "@/services/services";
import { useCompanyStatusStore } from "@/store/services/company-status-store";
import { useCompanyPackageStore } from "@/store/services/company-package-store";

type User = {
  _id: string;
  name: string;
  email: string;
};

// const PLANS: SubscriptionPlan[] = ["أساسى", "احترافى", "مؤسسى"];
// const STATUSES: SubscriptionStatus[] = ["نشط", "تجريبى", "منتهى"];

// const planColor: Record<SubscriptionPlan, string> = {
//   "أساسى": "bg-muted text-foreground border-border",
//   "احترافى": "bg-info/10 text-info border-info/20",
//   "مؤسسى": "bg-accent/10 text-accent border-accent/20",
// };
// const statusColor: Record<SubscriptionStatus, string> = {
//   "نشط": "bg-success/10 text-success border-success/20",
//   "تجريبى": "bg-warning/10 text-warning border-warning/20",
//   "منتهى": "bg-destructive/10 text-destructive border-destructive/20",
// };

// const empty = {
//   name: "", email: "", phone: "", address: "", commercialRegister: "",
//   plan: "احترافى" as SubscriptionPlan, subscriptionStatus: "تجريبى" as SubscriptionStatus,
//   renewalDate: new Date().toISOString().slice(0, 10),
// };
const HqCompanies = () => {
  const {openModal,} = useModalStore()
  const [pageIndex,setPageIndex] = useState(0)
  const [isEditing,setIsEditing] = useState(false)
  const [q, setQ] = useState("");
  const [planFilter, setPlanFilter] = useState<string>("all");
  const queryClient = useQueryClient()
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const {packageData} = useCompanyPackageStore()
  const [companyId,setCompanyId] = useState<string>("")
  const {data:companyRes = {},error,isPending} = 
  useQuery({
    queryKey:["companies",pageIndex,q,statusFilter,planFilter],
    queryFn:()=>getData("/companies",{
      ...(q && { name: q }),
      ...(statusFilter !== "all" && { status: statusFilter }),
      ...(planFilter !== "all" && { package: planFilter }),
      page:pageIndex + 1,
      limit:6,
    })
  })
  const companies = companyRes?.data?.companies ?? [];
  const totalPages = companyRes?.data?.totalPages ?? 0;
  const {setStatusData}=  useCompanyStatusStore() 
    const { data: statusRes } = useQuery({
      queryKey: ["status"],
      queryFn: () => getData("/status")
    });
  const status = statusRes?.data?.status ?? [];
  const {mutate:deleteCompany} = useMutation({
    mutationFn:(id:string)=>deleteData(`/companies/${id}`),
    onSuccess:()=>{
      queryClient.invalidateQueries({queryKey:["companies"]})
    }
  })
  const {mutate:updateCompanyStatus} = useMutation({
    mutationFn:({id,body}:{id:string,body:Object})=>patchData(`/companies/${id}`,body),
    onSuccess:()=>{
      queryClient.invalidateQueries({queryKey:["companies"]})
    }
  })
const columns: ColumnDef<any>[] = [
  {
    accessorKey: "name",
    header: "الشركة",
    cell: ({ row }) => (
      <div className="flex flex-col gap-2">
        <div className="text-[19px]">{row.original.name}</div>
        <div className="text-[16px] text-[#cecece]">{row.original.phone}</div>
      </div>
    ),
  },

  {
    accessorKey: "email",
    header: "البريد الالكتروني",
  },
  {
    accessorKey: "address",
    header: "العنوان",
  },
  {
    accessorKey: "package_name",
    header: "الباقة",
    cell:({row})=>(
      <div className={`
        px-1 text-center py-0.5 rounded-full border text-xs font-medium 
        ${row.original.package === "1" 
          ? "bg-muted text-foreground border-border" : 
          row.original.package === "2" 
          ? "bg-info/10 text-info border-info/20" : 
           row.original.package === "3"
           ? "bg-accent/10 text-accent border-accent/20" : 
           ""
        }`}>{row.original.package_name}</div>
    )
  },
  {
    accessorKey: "status_name",
    header: "الحالة",
    cell:({row})=>(
        <div className={`px-1 text-center py-0.5 rounded-full border text-xs font-medium ${
          row.original.status === "1" ? "bg-success/10 text-success border-success/20" : 
          row.original.status === "2" ? "bg-warning/10 text-warning border-warning/20" : 
          row.original.status === "3" ? "bg-destructive/10 text-destructive border-destructive/20" : 
          ""
        }`}>
          {row.original.status_name}
        </div>
    )
  },
  {
    accessorKey: "renewal_date",
    header: "التجديد",
    cell:({row})=>(
      <div>{new Date(row.original.renewal_date).toLocaleDateString()}</div>
    )
  },
  {
    accessorKey: "company_info",
    header: "البيانات",
    cell:({row})=>(      
    <div className="flex gap-1.5 text-[10px] text-muted-foreground">
      <span className="bg-muted px-1.5 py-0.5 rounded">{row.original.akar_number} عقار</span>
      <span className="bg-muted px-1.5 py-0.5 rounded">{row.original.client_number} عميل</span>
    </div>

    )
  },{
    accessorKey: "action",
    header: "إجراء",
    cell: ({ row }) => (
      <div className="flex gap-2">
         <button title="تفعيل/إيقاف" onClick={()=>{
          updateCompanyStatus({
            id: row.original.id,
            body: {
              status: row.original.status === "1" ? "3" : "1"
            }
          })
         }} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground">
             {row.original.status === "1" ? 
             <PowerOff className="w-4 h-4" /> : 
             <Power className="w-4 h-4" />}
        </button>
         <button onClick={() => {
          setCompanyId(row.original.id)
          openModal()
          setIsEditing(true)
         }} title="تعديل" 
         className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground">
            <Edit className="w-4 h-4" />
        </button>
        <button title="حذف" 
        onClick={async () => {
         await deleteCompany(row.original.id)
        }} 
        className="w-8 h-8 rounded-lg hover:bg-destructive/10 text-destructive flex items-center justify-center">
          <Trash2 className="w-4 h-4" />
        </button>

      </div>
    ),
  },
 
];
useEffect(()=>{
  if(status?.length  > 0) {
  setStatusData(status)
  }
},[status])


  return (
    <>
    <HeaderCard title="إدارة الشركات" subtitle={`${totalPages * companies.length} شركة فى المنصة`} action={
      <Button onClick={()=>{
        setIsEditing(false)
        openModal()
      }} className="gap-2"><Plus className="w-4 h-4" />إضافة شركة</Button>
    }/>
      <div className="glass-card rounded-2xl p-4 mb-5 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-64">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
          value={q} 
          onChange={(e) => setQ(e.target.value)} 
          placeholder="بحث بالاسم أو البريد" 
          className="pr-10" />
        </div>
        <Select value={planFilter} onValueChange={setPlanFilter}>
          <SelectTrigger className="w-40"><SelectValue placeholder="الباقة" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">كل الباقات</SelectItem>
            {packageData.map(p => <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40"><SelectValue placeholder="الحالة" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">كل الحالات</SelectItem>
            {status.map(s => <SelectItem  key={s.value} value={s.value}>{s.label}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      {isPending ? 
       <div className="flex justify-center items-center">
        <Loader />
       </div>
      : 
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <CustomTable 
          columns={columns} 
          data={companies} 
          onPageChange={(page)=>{
            setPageIndex(page)
          }} 
          pageSize={10} 
          totalPages={totalPages} 
          pageIndex={pageIndex} />
          {/* <table className="w-full text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="text-right p-3 font-medium">الشركة</th>
                <th className="text-right p-3 font-medium">التواصل</th>
                <th className="text-right p-3 font-medium">الباقة</th>
                <th className="text-right p-3 font-medium">الحالة</th>
                <th className="text-right p-3 font-medium">التجديد</th>
                <th className="text-right p-3 font-medium">البيانات</th>
                <th className="text-right p-3 font-medium">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => {
                const d = data[c.id];
                return (
                  <tr key={c.id} className="border-t border-border hover:bg-muted/30">
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg stat-gradient-blue flex items-center justify-center text-primary-foreground font-bold">{c.name.charAt(0)}</div>
                        <div>
                          <p className="font-medium">{c.name}</p>
                          <p className="text-xs text-muted-foreground">{c.commercialRegister}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3">
                      <p className="text-xs">{c.email}</p>
                      <p className="text-xs text-muted-foreground" dir="ltr">{c.phone}</p>
                    </td>
                    <td className="p-3"><span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${planColor[c.plan]}`}>{c.plan}</span></td>
                    <td className="p-3"><span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusColor[c.subscriptionStatus]}`}>{c.subscriptionStatus}</span></td>
                    <td className="p-3 text-xs">{c.renewalDate}</td>
                    <td className="p-3">
                      <div className="flex gap-1.5 text-[10px] text-muted-foreground">
                        <span className="bg-muted px-1.5 py-0.5 rounded">{d?.properties.length ?? 0} عقار</span>
                        <span className="bg-muted px-1.5 py-0.5 rounded">{d?.leads.length ?? 0} عميل</span>
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="flex gap-1">
                        <button title="دخول الداشبورد" onClick={() => navigate(`/admin/${c.id}`)} className="w-8 h-8 rounded-lg hover:bg-primary/10 text-primary flex items-center justify-center"><ArrowLeft className="w-4 h-4" /></button>
                        <button title="تفعيل/إيقاف" onClick={() => toggleStatus(c)} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground">
                          {c.subscriptionStatus === "نشط" ? <PowerOff className="w-4 h-4" /> : <Power className="w-4 h-4" />}
                        </button>
                        <button title="تعديل" onClick={() => {
                          openModal()
                          setIsEditing(true)
                        }} 
                        className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground">
                          <Edit className="w-4 h-4" />
                          </button>
                        <button title="حذف" onClick={() => remove(c)} className="w-8 h-8 rounded-lg hover:bg-destructive/10 text-destructive flex items-center justify-center"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="p-8 text-center text-muted-foreground">لا توجد نتائج</td></tr>
              )}
            </tbody>
          </table> */}
        </div>
      </div>}

     <NewCompany companyId={companyId} editing={isEditing}/>
      </>
  );
};

export default HqCompanies;
