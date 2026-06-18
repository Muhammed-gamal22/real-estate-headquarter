import { CompanyPackage, companyStatus } from "@/types";
export interface CompanyStatusStoreProps{
    statusData:companyStatus[];
    setStatusData:(state:companyStatus[])=>void;
}
export interface CompanyPackageStoreProps{
    packageData:CompanyPackage[];
    setPackageData:(state:CompanyPackage[])=>void;
}

export interface Company{
    companies:string[];
    setCompanies:(state:string[])=>void;
}
export interface InvoiceStatusStoreProps{
    statusData:string[];
    setStatusData:(state:string[])=>void;
}