import { ReactNode } from "react";
import SiteNavbar from "./SiteNavbar";
import SiteFooter from "./SiteFooter";
import WhatsAppFloat from "./WhatsAppFloat";

const SiteLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen bg-[hsl(220_30%_7%)] text-[hsl(40_30%_95%)] font-body">
      <SiteNavbar />
      <main>{children}</main>
      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
};

export default SiteLayout;
