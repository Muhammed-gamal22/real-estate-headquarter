import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import StatsGrid from "@/components/StatsGrid";
import DashboardCharts from "@/components/DashboardCharts";
import RecentLeads from "@/components/RecentLeads";
import RecentProperties from "@/components/RecentProperties";

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-body">
      <DashboardSidebar />
      <main className="mr-64 p-6 lg:p-8 transition-all duration-300">
        <DashboardHeader />
        <div className="space-y-6">
          <StatsGrid />
          <DashboardCharts />
          <RecentLeads />
          <RecentProperties />
        </div>
      </main>
    </div>
  );
};

export default Index;
