import HeaderCard from '@/components/HeaderCard'
import { Edit, MoreVertical, Plus, Trash2 } from 'lucide-react'
import { Button } from "@/components/ui/button";
import { useState } from 'react';
import CustomTable from '@/customs/CustomTable';
import { Avatar, AvatarFallback } from '@radix-ui/react-avatar';
import { ColumnDef } from '@tanstack/react-table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@radix-ui/react-dropdown-menu';
import { useQuery } from '@tanstack/react-query';
import { getData } from '@/services/services';
import { useParams } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';

const HqUsers = () => {
const [pageIndex,setPageIndex] = useState(0)
const params = useParams()
const queryClient = useQueryClient()
const {data:resData} = useQuery({
  staleTime: 0,
  gcTime: 0,
  queryKey: ['hq-users'],
  queryFn: () =>getData(`companies/${params.id}/users`)}
)
const users = resData?.users || []
const columns: ColumnDef<any>[] = [
  {
    accessorKey: "user",
    header: "المستخدم",
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg stat-gradient-blue flex items-center justify-center text-primary-foreground font-bold">{row.original.user_name.trim().charAt(0)}</div>
        <div>
          <p className="font-medium">{row.original.user_name}</p>
          <p className="text-xs text-muted-foreground">
            {row.original.user_role}
          </p>
        </div>
      </div>
    ),
  },

  {
    accessorKey: "email",
    header: "البريد الإلكتروني",
    cell: ({ row }) => (
      <span className="text-sm">{row.original.user_email}</span>
    ),
  },

  {
    accessorKey: "role",
    header: "الدور",
    cell: ({ row }) => {
      const roleStyles: Record<string, string> = {
        admin: "bg-blue-100 text-blue-700 border-blue-200",
        sales: "bg-purple-100 text-purple-700 border-purple-200",
        marketing: "bg-orange-100 text-orange-700 border-orange-200",
        accountant: "bg-cyan-100 text-cyan-700 border-cyan-200",
        employee: "bg-gray-100 text-gray-700 border-gray-200",
      };

      const roleLabels: Record<string, string> = {
        admin: "مدير",
        sales: "مبيعات",
        marketing: "تسويق",
        accountant: "محاسب",
        employee: "موظف",
      };

      return (
        <span
          className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${
            roleStyles[row.original.user_role]
          }`}
        >
         {row.original.user_role}
        </span>
      );
    },
  },

  {
    accessorKey: "status",
    header: "الحالة",
    cell: ({ row }) => (
      <span
        className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${
          row.original.active
            ? "bg-green-100 text-green-700 border-green-200"
            : "bg-yellow-100 text-yellow-700 border-yellow-200"
        }`}
      >
        {row.original.active ? "نشط" : "بانتظار التفعيل"}
      </span>
    ),
  },

  {
    accessorKey: "last_login",
    header: "آخر تسجيل دخول",
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span className="text-sm">fdafsdfdsf</span>
        <span className="text-xs text-muted-foreground">
          xasdasdsaddasd
        </span>
      </div>
    ),
  },

  {
    accessorKey: "actions",
    header: "الإجراءات",
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
        //   onClick={() => editUser(row.original.id)}
        >
          <Edit className="h-4 w-4" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          className="text-destructive"
        //   onClick={() => deleteUser(row.original.id)}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              إعادة إرسال الدعوة
            </DropdownMenuItem>

            <DropdownMenuItem>
              إعادة تعيين كلمة المرور
            </DropdownMenuItem>

            <DropdownMenuItem>
              تعطيل الحساب
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    ),
  },
];
  return (
    <div>
      <HeaderCard title="إدارة المستخدمين" 
      subtitle={"ادارة المستخدمين والصلاحيات داخل الشركة"} action={
      <Button onClick={()=>{}} 
      className="gap-2">
        <Plus className="w-4 h-4" />إضافة مستخدم</Button>
    }/>
    <div className="overflow-x-auto">
    <CustomTable 
    columns={columns} 
    data={users} 
    onPageChange={(page)=>{
     setPageIndex(page)
     }} 
     pageSize={10} 
     totalPages={1} 
     pageIndex={pageIndex} />
    
    </div>
    </div>
  )
}

export default HqUsers