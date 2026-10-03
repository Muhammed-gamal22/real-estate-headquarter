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
    isNewPackageModalOpen: boolean;
    isEditPackageModalOpen: boolean;
    isNewAnnouncementModalOpen: boolean;
    isEditAnnouncementModalOpen: boolean;
    closeEditPackageModal: () => void;
    closeEditAnnouncementModal: () => void;
    editAnnouncementModal: () => void;
    openModal: () => void;
    openNewInvoice: () => void;
    openNewPackageModal: () => void;
    editPackageModal: () => void;
    closeModal: () => void;
    closeInvoiceModal: () => void;
    closeNewPackageModal: () => void;
    openNewAnnouncementModal: () => void;
    closeNewAnnouncementModal: () => void;
}
export interface CompanyFormProps {
    name: string;
    email: string;
    location: {
        lng: string;
        lat: string;
    }
    phone: string;
    address: string;
    package: string;
    status: string;
    renewal_date: string;
    akar_number: string;
    client_number: string
    commercial_register: number
}
export interface companyStatus {
    id: number;
    label: string;
    value: string;
}
export interface CompanyPackage {
    label: string;
    value: string;
}
export interface Package {
    _id: string;
    package_name: string;
    package_price: number;
    number_of_users: string;
    number_of_properties: string;
    features: any[]
    most_popular: boolean;
}

export interface Announcement {
    _id: string;
    announce_title: string;
    announce_description: string;
    announce_target_audience: string;
    announce_target_audience_name: string;
    announce_level: string;
    is_active: boolean;
    created_at: string;
}

export interface ErrorResponse {
    status: string;
    message: string;
}