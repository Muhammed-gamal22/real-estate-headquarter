import { useState, useMemo, useEffect } from "react";
import { useNavigate, useRouteError } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Building2, Edit, Loader, Plus, Power, PowerOff, Search, Trash2, Users } from "lucide-react";
import { toast } from "sonner";
import HeaderCard from "@/components/HeaderCard";
import NewCompany from "@/modals/NewCompany";
import useModalStore from "@/store/modal-store";
import CustomTable from "@/customs/CustomTable";
import { ColumnDef } from "@tanstack/react-table";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteData, getData, patchData, postData } from "@/services/services";
import { useCompanyStatusStore } from "@/store/services/company-status-store";
import { useCompanyPackageStore } from "@/store/services/company-package-store";
import EmptyBox from "@/customs/EmptyBox";
import CustomLoader from "@/customs/CustomLoader";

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
  const { openModal } = useModalStore()
  const navigate = useNavigate()
  const packageStyles = {
    "أساسى": "bg-muted text-foreground border-border",
    "إحترافى": "bg-info/10 text-info border-info/20",
    "مؤسسى": "bg-accent/10 text-accent border-accent/20",
  };
  const [pageIndex, setPageIndex] = useState(0)
  const [isEditing, setIsEditing] = useState(false)
  const [q, setQ] = useState("");
  const [planFilter, setPlanFilter] = useState<string>("all");
  const queryClient = useQueryClient()
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const { packageData } = useCompanyPackageStore()
  const [companyId, setCompanyId] = useState<string>("")
  const { data: companyRes = {}, error, isPending } =
    useQuery({
      queryKey: ["companies", pageIndex, q, statusFilter, planFilter],
      queryFn: () => getData("/companies", {
        ...(q && { name: q }),
        ...(statusFilter !== "all" && { status: statusFilter }),
        ...(planFilter !== "all" && { package: planFilter }),
        page: pageIndex + 1,
        limit: 6,
      })
    })
  const companies = companyRes?.data?.companies ?? [];
  const totalPages = companyRes?.data?.totalPages ?? 0;
  const { setStatusData } = useCompanyStatusStore()
  const { data: statusRes } = useQuery({
    queryKey: ["status"],
    queryFn: () => getData("/status")
  });
  const status = statusRes?.data?.status ?? [];
  const { mutate: deleteCompany } = useMutation({
    mutationFn: (id: string) => deleteData(`/companies/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["companies"] })
    }
  })
  const { mutate: updateCompanyStatus } = useMutation({
    mutationFn: ({ id, body }: { id: string, body: Object }) => patchData(`/companies/${id}`, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["companies"] })
    }
  })
  const { mutate: loginAsUser } = useMutation({
    mutationFn: (company_id: string) => postData("/headquarters/headquarter-login", {
      company_id
    }),
    onSuccess: (response) => {
      window.open(`http://localhost:8080/login/${response.companyUser?.company_id}?token=${response.token}`, "_blank")
      // window.location.href = `http://localhost:8080/login/${response.companyUser?.company_id}?token=${response.token}`;
      // window.location.href = `http://localhost:8081/`;
    }
  })
  const columns: ColumnDef<any>[] = [
    {
      accessorKey: "name",
      header: "الشركة",
      cell: ({ row }) => (
        <div className="flex gap-4">
          <div className="w-9 h-9 rounded-lg stat-gradient-blue flex items-center justify-center text-primary-foreground font-bold">{row.original.name.trim().charAt(0)}</div>
          <div className="flex flex-col gap-2">
            <p className="font-medium">{row.original.name}</p>
            <p className="text-xs text-muted-foreground">
              {row.original.commercial_register}
            </p>
          </div>
        </div>
      ),
    },

    {
      accessorKey: "contact",
      header: "التواصل",
      cell: ({ row }) => (
        <div className="flex flex-col gap-1">
          <div className="text-xs">{row.original.email}</div>
          <div className="text-xs text-muted-foreground" dir="ltr">{row.original.phone}</div>
        </div>
      )
    },
    {
      accessorKey: "package",
      header: "الباقة",
      cell: ({ row }) => {
        const pkg = row.original.package?.trim();
        return (
          <span className={`
        px-2.5 py-0.5 text-center rounded-full border text-xs font-medium ${packageStyles[pkg] || ""
            } `}>{row.original.package}</span>
        )
      }
    },
    {
      accessorKey: "status_name",
      header: "الحالة",
      cell: ({ row }) => (
        <span className={`px-2.5 py-0.5 text-center  rounded-full border text-xs font-medium ${row.original.status === "1" ? "bg-success/10 text-success border-success/20" :
          row.original.status === "2" ? "bg-warning/10 text-warning border-warning/20" :
            row.original.status === "3" ? "bg-destructive/10 text-destructive border-destructive/20" :
              ""
          }`}>
          {row.original.status_name}
        </span>
      )
    },
    {
      accessorKey: "renewal_date",
      header: "تاريخ البدء/التجديد",
      cell: ({ row }) => (
        <div>{new Date(row.original.renewal_date).toLocaleDateString("ar-SA")}</div>
      )
    },
    {
      accessorKey: "company_info",
      header: "البيانات",
      cell: ({ row }) => (
        <div className="flex gap-1.5 text-[10px] text-muted-foreground">
          <span className="bg-muted px-1.5 py-0.5 rounded">{row.original.akar_number} عقار</span>
          <span className="bg-muted px-1.5 py-0.5 rounded">{row.original.client_number} عميل</span>
        </div>

      )
    }, {
      accessorKey: "action",
      header: "إجراء",
      cell: ({ row }) => (
        <div className="flex gap-2">
          <button title="دخول الداشبورد" onClick={async () => {
            console.log(row.original.id)
            await loginAsUser(row.original.id)
          }}
            className="w-8 h-8 rounded-lg hover:bg-primary/10 text-primary flex items-center justify-center">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            title="تفعيل/إيقاف"
            onClick={() => {
              updateCompanyStatus({
                id: row.original._id,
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
          <button onClick={() => {
            const id = row.original.id
            navigate(`/hq/companies/users/${id}`)
            queryClient.invalidateQueries({ queryKey: ["hq-users"] })
          }} title="إدارة المستخدمين" className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground">
            <Users className="w-4 h-4" />
          </button>

        </div>
      ),
    },

  ];
  useEffect(() => {
    if (status?.length > 0) {
      setStatusData(status)
    }
  }, [status])


  return (
    <>
      <HeaderCard title="إدارة الشركات" subtitle={`${totalPages * companies.length} شركة فى المنصة`} action={
        <Button onClick={() => {
          setIsEditing(false)
          openModal()
        }} className="gap-2"><Plus className="w-4 h-4" />إضافة شركة</Button>
      } />
      {companies.length > 0 && <div className="glass-card rounded-2xl p-4 mb-5 flex flex-wrap gap-3 items-center">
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
            {packageData.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40"><SelectValue placeholder="الحالة" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">كل الحالات</SelectItem>
            {status.map(s => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>}
      {isPending ?
        <CustomLoader />
        : companies.length === 0 ?
          <EmptyBox title="لا توجد شركات" icon={<Building2
            className="w-12 h-12" />} />
          :
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <CustomTable
                columns={columns}
                data={companies}
                onPageChange={(page) => {
                  setPageIndex(page)
                }}
                pageSize={10}
                totalPages={totalPages}
                pageIndex={pageIndex} />

            </div>
          </div>}

      <NewCompany companyId={companyId} editing={isEditing} />
    </>
  );
};

export default HqCompanies;
