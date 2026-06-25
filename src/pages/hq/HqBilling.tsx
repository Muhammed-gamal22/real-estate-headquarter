import { useState, useMemo, useEffect } from "react";
import { useHq, type Invoice } from "@/contexts/HqContext";
import HeaderCard from "@/components/HeaderCard";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, FileText, Trash2, CheckCircle, XCircle, DollarSign, Loader, Receipt } from "lucide-react";
import { toast } from "sonner";
import CustomTable from "@/customs/CustomTable";
import { ColumnDef } from "@tanstack/react-table";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getData, patchData, deleteData } from "@/services/services";
import SelectBox from "@/customs/SelectBox";
import NewInvoice from "@/modals/NewInvoice";
import { useCompanyStore } from "@/store/services/companies-store";
import useModalStore from "@/store/modal-store";
import { useCompanyPackageStore } from "@/store/services/company-package-store";
import { useInvoiceStatusStore } from "@/store/services/invoice-status-store";
import EmptyBox from "@/customs/EmptyBox";
import CustomLoader from "@/customs/CustomLoader";
const statusColor: Record<Invoice["status"], string> = {
  "مدفوعة": "bg-success/10 text-success border-success/20",
  "معلقة": "bg-warning/10 text-warning border-warning/20",
  "متأخرة": "bg-destructive/10 text-destructive border-destructive/20",
  "ملغاة": "bg-muted text-muted-foreground border-border",
};

const HqBilling = () => {
  const [statusFilter, setStatusFilter] = useState("all");
  const [companyFilter, setCompanyFilter] = useState("all");
  const [pageIndex,setPageIndex] = useState(0)
  const queryClient = useQueryClient()
  const {setCompanies} = useCompanyStore()
  const {setStatusData} = useInvoiceStatusStore()
  const {openNewInvoice} = useModalStore()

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

   const {data:dataRes} = useQuery({
    queryKey:["invoices/get-companies"],
    queryFn:() => getData("invoices/get-companies")
   })

   const {data:staticsRes} = useQuery({
    queryKey:["invoices/statics"],
    queryFn:() => getData("/invoices/statics")
   })
    
  const {data:statusRes} = useQuery({
    queryKey:["invoices/get-invoice-status"],
    queryFn:() => getData("invoices/get-invoice-status")
  })
  const companies = dataRes?.data?.result || []
  const status = statusRes?.data?.status || []
  const statics = staticsRes?.data?.invoiceStatics || []

   useEffect(()=>{
    if(companies.length > 0){
      setCompanies(companies)
    }
   },[companies])
   console.log(statusRes)
   useEffect(()=>{
    if(status.length > 0){
      setStatusData(status)
    }
   },[status])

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
      cell:({row})=>{
        return <span className="text-xs px-2 py-0.5 rounded-full bg-muted">{row.original.package}</span>
      }
    },
    {
      accessorKey: "amount",
      header: "القيمة",
      cell:({row})=>{
        return <span className="font-semibold">{row.original.amount}  ر.س</span>
      }
    },
    
    {
      accessorKey: "issue_date",
      header: "تاريخ الإصدار",
      cell:({row})=>{
        const d = row.original.issue_date;
        return d ? <span className="text-sm">{new Date(d).toLocaleDateString('ar-SA')}</span> : <span className="text-sm">-</span>;
      }
    },
    {
      accessorKey: "due_date",
      header: "تاريخ الاستحقاق",
      cell:({row})=>{
        const d = row.original.due_date;
        return d ? <span className="text-sm">{new Date(d).toLocaleDateString('ar-SA')}</span> : <span className="text-sm">-</span>;
      }
    },
    {
      accessorKey: "status",
      header: "الحالة",
        cell:({row})=>(
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${
          row.original.status === "مدفوعة" ? "bg-success/10 text-success border-success/20" : 
          row.original.status === "معلقة" ? "bg-warning/10 text-warning border-warning/20" : 
          row.original.status === "متأخرة" ? "bg-destructive/10 text-destructive border-destructive/20" : 
          row.original.status === "ملغاة" ? "bg-muted text-muted-foreground border-border" : 
          ""
        }`}>
          {row.original.status}
        </span>
    )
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

  return (
    <>
    <HeaderCard title="الاشتراكات والفواتير" subtitle="إصدار وتتبع الفواتير وحالات الدفع" action={
      <Button onClick={openNewInvoice} className="gap-2"><Plus className="w-4 h-4" />فاتورة جديدة</Button>
    }/>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        {statics.map((s:any) => (
          <div key={s.name} className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{s.name}</p>
                <p className="text-2xl font-heading font-bold mt-1">{s.value} ر.س</p>
              </div>
              <div className={`w-11 h-11 rounded-xl 
                ${s.name === "إجمالي المبالغ" ? "stat-gradient-green" : 
                s.name === "المبالغ المعلقة" ? "stat-gradient-amber" : "stat-gradient-purple"} flex items-center justify-center`}>
                <DollarSign className="w-5 h-5 text-primary-foreground" />
              </div>
            </div>
          </div>
        ))}
      </div>
      {invoices.length > 0 ? (
        <>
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
            {status.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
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
          
            </div>
     </div>
        </>
       )  : isPending ? <CustomLoader/> :  invoices.length === 0 ? (
        <EmptyBox title="لا توجد اشتراكات" icon={
          <Receipt className="w-12 h-12" />
        } />
      ) : null}
        
            
    
      
            
            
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
         <NewInvoice/>
    </>
  );
};

export default HqBilling;
