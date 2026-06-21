import { ModalStoreProps } from "@/types"
import {create} from "zustand"
const useModalStore = create<ModalStoreProps>((set)=>({
    isOpen:false,
    isInvoiceModalOpen:false,
    isNewPackageModalOpen:false,
    isEditPackageModalOpen:false,
    isNewAnnouncementModalOpen:false,
    closeEditPackageModal:()=>set({isEditPackageModalOpen:false}),
    openNewInvoice:()=>set({isInvoiceModalOpen:true}),
    openModal:()=>set({isOpen:true}),
    closeModal:()=>set({isOpen:false}),
    closeInvoiceModal:()=>set({isInvoiceModalOpen:false}),
    openNewPackageModal:()=>set({isNewPackageModalOpen:true}),
    closeNewPackageModal:()=>set({isNewPackageModalOpen:false}),
    editPackageModal:()=>set({isEditPackageModalOpen:true}),
    isEditAnnouncementModalOpen:false,
    openNewAnnouncementModal:()=>set({isNewAnnouncementModalOpen:true}),
    editAnnouncementModal:()=>set({isEditAnnouncementModalOpen:true}),
    closeEditAnnouncementModal:()=>set({isEditAnnouncementModalOpen:false}),
    closeNewAnnouncementModal:()=>set({isNewAnnouncementModalOpen:false}),
    
}))
export default useModalStore