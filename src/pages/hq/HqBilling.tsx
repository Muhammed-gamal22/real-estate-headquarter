import { useState, useMemo } from "react";
import { useCompanies } from "@/contexts/CompaniesContext";
import { useHq, type Invoice } from "@/contexts/HqContext";
import HeaderCard from "@/components/HeaderCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, FileText, Trash2, CheckCircle, XCircle, DollarSign } from "lucide-react";
import { toast } from "sonner";
import CustomTable from "@/customs/CustomTable";
import { ColumnDef } from "@tanstack/react-table";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getData, patchData, deleteData } from "@/services/services";
import SelectBox from "@/customs/SelectBox";
const STATUSES: Invoice["status"][] = ["مدفوعة", "معلقة", "متأخرة", "ملغاة"];
const statusColor: Record<Invoice["status"], string> = {
  "مدفوعة": "bg-success/10 text-success border-success/20",
  "معلقة": "bg-warning/10 text-warning border-warning/20",
  "متأخرة": "bg-destructive/10 text-destructive border-destructive/20",
  "ملغاة": "bg-muted text-muted-foreground border-border",
};

const HqBilling = () => {
  const [open, setOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const [companyFilter, setCompanyFilter] = useState("all");
  const [pageIndex,setPageIndex] = useState(0)
  const queryClient = useQueryClient()
  
  const {data:{data:{invoices=[],totalPages} = {}} = {},error,isPending} = useQuery({
      queryKey:["invoices",companyFilter,statusFilter,pageIndex],
      queryFn:() => getData("invoices",{  
        ...(companyFilter !== "all" && { company_name: companyFilter }),
        ...(statusFilter !== "all" && { status: statusFilter }),
        page:pageIndex + 1,limit:10})
    })
   const {mutate:markAsPaid} = useMutation <{id:string,updateData:any},Error, {id:string,updateData:any}>({
    mutationFn:({id,updateData}) => patchData(`invoices/${id}`,updateData) ,
    onSuccess:()=>{
      queryClient.invalidateQueries({queryKey:["invoices"]})
    }
   })
  const {mutate:deleteInvoice} = useMutation({
    mutationFn:(id:string) => deleteData(`invoices/${id}`) ,
    onSuccess:()=>{
      queryClient.invalidateQueries({queryKey:["invoices"]})
    }
   })

   const {data:{data:{result:companies=[]} = {}} = {}} = useQuery({
    queryKey:["invoices/get-companies"],
    queryFn:() => getData("invoices/get-companies")
   })

   console.log(companies)
  const columns: ColumnDef<any>[] = [
    {
      accessorKey: "invoice_id",
      header: "رقم الفاتورة",
    },
    {
      accessorKey: "company_name",
      header: "اسم الشركة",
    },
    {
      accessorKey: "package",
      header: "الباقة",
    },
    {
      accessorKey: "amount",
      header: "المبلغ",
    },
    {
      accessorKey: "status",
      header: "الحالة",
    },
    {
      accessorKey: "issue_date",
      header: "تاريخ الإصدار",
    },
    {
      accessorKey: "due_date",
      header: "تاريخ الاستحقاق",
    },
    {
      accessorKey: "actions",
      header: "الإجراءات",
      cell:({row})=>{
        const i = row.original;
        return (
        <div className="flex gap-1">
           {i.status !== "مدفوعة" && (
            <button onClick={async ()=>{
              await markAsPaid({id:i._id,updateData:{status: "مدفوعة"}})
            }} title="تسجيل دفع" className="w-8 h-8 rounded-lg hover:bg-success/10 text-success flex items-center justify-center">
              <CheckCircle className="w-4 h-4" />
              </button>
          )}
            {i.status !== "ملغاة" && (
            <button onClick={async ()=>{
              await markAsPaid({id:i._id,updateData:{status: "ملغاة"}})
            }} title="إلغاء" className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground">
              <XCircle className="w-4 h-4" />
              </button>
            )}
          <button onClick={async ()=>{
            await deleteInvoice(i._id)
          }} title="حذف" className="w-8 h-8 rounded-lg hover:bg-destructive/10 text-destructive flex items-center justify-center">
            <Trash2 className="w-4 h-4" />
            </button>
        </div>
      )
      }
    }
   
  ];
  



  
  const submit = () => {

  };

;

  return (
    <>
    <HeaderCard title="الاشتراكات والفواتير" subtitle="إصدار وتتبع الفواتير وحالات الدفع" action={
      <Button onClick={() => setOpen(true)} className="gap-2"><Plus className="w-4 h-4" />فاتورة جديدة</Button>
    }/>
      {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        {[
          { label: "إجمالى المدفوع", value: totals.paid, grad: "stat-gradient-green" },
          { label: "فواتير معلقة", value: totals.pending, grad: "stat-gradient-amber" },
          { label: "فواتير متأخرة", value: totals.overdue, grad: "stat-gradient-purple" },
        ].map(s => (
          <div key={s.label} className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="text-2xl font-heading font-bold mt-1">{s.value.toLocaleString()} ر.س</p>
              </div>
              <div className={`w-11 h-11 rounded-xl ${s.grad} flex items-center justify-center`}>
                <DollarSign className="w-5 h-5 text-primary-foreground" />
              </div>
            </div>
          </div>
        ))}
      </div> */}

      <div className="glass-card rounded-2xl p-4 mb-5 flex flex-wrap gap-3">
        {/* <SelectBox
          options={companies.map(c => ({ label: c, value: c }))}
          name="company"
          placeholder="الشركة"
          rules={{ required: "الشركة مطلوبة" }}
        /> */}
        <Select value={companyFilter} onValueChange={setCompanyFilter}>
          <SelectTrigger className="w-56"><SelectValue placeholder="الشركة" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">كل الشركات</SelectItem>
            {companies.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40"><SelectValue placeholder="الحالة" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">كل الحالات</SelectItem>
            {STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <CustomTable 
      data={invoices} 
      columns={columns as any} 
      onPageChange={(page)=>{
        setPageIndex(page)
      }} 
      pageSize={10} 
      totalPages={totalPages} 
      pageIndex={pageIndex}
     />

      {/* <div className="glass-card rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-muted-foreground">
            <tr>
              <th className="text-right p-3">رقم الفاتورة</th>
              <th className="text-right p-3">الشركة</th>
              <th className="text-right p-3">الباقة</th>
              <th className="text-right p-3">القيمة</th>
              <th className="text-right p-3">الإصدار</th>
              <th className="text-right p-3">الاستحقاق</th>
              <th className="text-right p-3">الحالة</th>
              <th className="text-right p-3">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(i => (
              <tr key={i.id} className="border-t border-border hover:bg-muted/30">
                <td className="p-3 font-mono text-xs">{i.id.toUpperCase()}</td>
                <td className="p-3">{companyName(i.companyId)}</td>
                <td className="p-3"><span className="text-xs px-2 py-0.5 rounded-full bg-muted">{i.plan}</span></td>
                <td className="p-3 font-semibold">{i.amount.toLocaleString()} ر.س</td>
                <td className="p-3 text-xs">{i.issueDate}</td>
                <td className="p-3 text-xs">{i.dueDate}</td>
                <td className="p-3"><span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusColor[i.status]}`}>{i.status}</span></td>
                <td className="p-3">
                  <div className="flex gap-1">
                    {i.status !== "مدفوعة" && (
                      <button onClick={() => markPaid(i)} title="تسجيل دفع" className="w-8 h-8 rounded-lg hover:bg-success/10 text-success flex items-center justify-center"><CheckCircle className="w-4 h-4" /></button>
                    )}
                    {i.status !== "ملغاة" && (
                      <button onClick={() => updateInvoice(i.id, { status: "ملغاة" })} title="إلغاء" className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground"><XCircle className="w-4 h-4" /></button>
                    )}
                    <button onClick={() => { if (confirm("حذف الفاتورة؟")) deleteInvoice(i.id); }} title="حذف" className="w-8 h-8 rounded-lg hover:bg-destructive/10 text-destructive flex items-center justify-center"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={8} className="p-8 text-center text-muted-foreground"><FileText className="w-8 h-8 mx-auto mb-2 opacity-40" />لا توجد فواتير</td></tr>
            )}
          </tbody>
        </table>
      </div> */}

      {/* <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent dir="rtl">
          <DialogHeader><DialogTitle>إنشاء فاتورة جديدة</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>الشركة</Label>
              <Select value={form.companyId} onValueChange={(v) => setForm({ ...form, companyId: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{companies.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>الباقة</Label>
                <Select value={form.plan} onValueChange={(v) => {
                  const p = plans.find(x => x.name === v);
                  setForm({ ...form, plan: v, amount: p?.priceMonthly ?? form.amount });
                }}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{plans.map(p => <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2"><Label>القيمة (ر.س)</Label><Input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: +e.target.value })} /></div>
              <div className="space-y-2"><Label>تاريخ الإصدار</Label><Input type="date" value={form.issueDate} onChange={(e) => setForm({ ...form, issueDate: e.target.value })} /></div>
              <div className="space-y-2"><Label>تاريخ الاستحقاق</Label><Input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} /></div>
            </div>
            <div className="space-y-2">
              <Label>الحالة</Label>
              <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as Invoice["status"] })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>إلغاء</Button>
            <Button onClick={submit}>إصدار</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog> */}
    </>
  );
};

export default HqBilling;
