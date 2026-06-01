import HqSidebar from "../components/hq/HqSidebar";
import HeaderCard from "../components/HeaderCard";
import { PagesLayoutWrapperProps } from "@/types";
import { Outlet } from "react-router-dom";

const PagesLayoutWrapper = () => {
  return (
    <div className="min-h-screen bg-background font-body">
      <HqSidebar />
      <main className="mr-64 p-6 lg:p-8 transition-all duration-300">
        {/* <HeaderCard title={title} subtitle={subtitle} action={action} /> */}
        <Outlet/>
      </main>
    </div>
  );
};

export default PagesLayoutWrapper;