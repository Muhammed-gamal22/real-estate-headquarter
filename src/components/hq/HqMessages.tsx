import React from 'react'
import { getData } from '@/services/services'
import { useQuery } from '@tanstack/react-query'
import CustomLoader from '@/customs/CustomLoader'
import { ColumnDef } from '@tanstack/react-table'
import CustomTable from '@/customs/CustomTable'

const HqMessages = () => {
    const [pageIndex, setPageIndex] = React.useState(0)
    const { data: messageRes = {}, error, isPending } =
        useQuery({
            queryKey: ["messages", pageIndex],
            queryFn: () => getData("/messages", {
                page: pageIndex + 1,
                limit: 6,
            })
        })
    const messages = messageRes?.data?.messages || []
    const totalPages = messageRes?.data?.totalPages ?? 0;


    const columns: ColumnDef<any>[] = [
        {
            accessorKey: "name",
            header: "الاسم",
            cell: ({ row }) => (
                <div className="flex gap-4">
                    <div className="w-9 h-9 rounded-lg stat-gradient-blue flex items-center justify-center text-primary-foreground font-bold">{row.original.name.trim().charAt(0)}</div>
                    <p className="font-medium">{row.original.name}</p>
                </div>
            ),
        },
        {
            accessorKey: "email",
            header: "البريد",
            cell: ({ row }) => (
                <div className="flex gap-4">
                    <p className="font-medium">{row.original.email}</p>
                </div>
            ),
        },
        {
            accessorKey: "phone",
            header: "الهاتف",
            cell: ({ row }) => (
                <div className="flex gap-4">
                    <p className="font-medium">{row.original.phone}</p>
                </div>
            ),
        },

        {
            accessorKey: "message",
            header: "الرسالة",
            cell: ({ row }) => (
                <div className="flex gap-4">
                    <p className="font-medium">{row.original.message}</p>
                </div>
            ),
        },



    ];

    return (
        <div>
            <p className="text-2xl">رسائل مستخدمى النظام</p>
            <div className="glass-card rounded-2xl mt-12 overflow-hidden">
                <div className="overflow-x-auto">
                    <CustomTable
                        columns={columns}
                        data={messages}
                        onPageChange={(page) => {
                            setPageIndex(page)
                        }}
                        pageSize={10}
                        totalPages={totalPages}
                        pageIndex={pageIndex} />

                </div>
            </div>
        </div>
    )
}

export default HqMessages