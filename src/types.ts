export interface HeaderCardProps {
    title: string;
    subtitle?: string;
    action?: React.ReactNode;
};

export interface PagesLayoutWrapperProps extends HeaderCardProps {
    children: React.ReactNode;
};

export interface ModalStoreProps {
    isOpen: boolean;
    isInvoiceModalOpen: boolean;
    isNewPackageModalOpen:boolean;
    openModal: () => void;
    openNewInvoice: () => void;
    openNewPackageModal: () => void;
    closeModal: () => void;
    closeInvoiceModal: () => void;
    closeNewPackageModal: () => void;
}
export interface CompanyFormProps {
    name: string;
    email: string;
    phone: string;
    address: string;
    package: string;
    status: string;
    renewal_date: string;
    akar_number:string;
    client_number:string
}
export interface companyStatus{
    id:number;
    label:string ;
    value:string;
}
export interface CompanyPackage{
    id:number;
    label:string ;
    value:string;
}
export interface Package{
    _id:string;
    package_name:string;
    package_price:number;
    number_of_users:number;
    number_of_properties:number;
    features: any[]
    most_popular:boolean;
}

