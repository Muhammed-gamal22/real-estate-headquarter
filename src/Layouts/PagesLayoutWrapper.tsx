import React from 'react'
import DashboardHeader from '@/components/DashboardHeader'
import DashboardSidebar from '@/components/DashboardSidebar'
import { Outlet } from 'react-router-dom'

const PagesLayoutWrapper = () => {
  return (
    <div className="min-h-screen  bg-background font-body">
      <DashboardSidebar />
      <main className="p-6 mr-64 lg:p-8 transition-all duration-300">
        <DashboardHeader />
        <Outlet />
      </main>
    </div>
  )
}

export default PagesLayoutWrapper