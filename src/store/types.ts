import { CompanyPackage, companyStatus } from "@/types";
export interface CompanyStatusStoreProps{
    statusData:companyStatus[];
    setStatusData:(state:companyStatus[])=>void;
}
export interface CompanyPackageStoreProps{
    packageData:CompanyPackage[];
    setPackageData:(state:CompanyPackage[])=>void;

}