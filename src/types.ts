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
    openModal: () => void;
    closeModal: () => void;
}
export interface CompanyFormProps {
    company_name: string;
    email: string;
    phone: string;
    address: string;
    commercial_register: string;
    plan: string;
    subscription_status: string;
    renewal_date: string;
}