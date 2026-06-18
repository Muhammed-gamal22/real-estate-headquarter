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
    openModal: () => void;
    openNewInvoice: () => void;
    closeModal: () => void;
    closeInvoiceModal: () => void;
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

