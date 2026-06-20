import { ModalStoreProps } from "@/types"
import {create} from "zustand"
const useModalStore = create<ModalStoreProps>((set)=>({
    isOpen:false,
    isInvoiceModalOpen:false,
    isNewPackageModalOpen:false,
    openNewInvoice:()=>set({isInvoiceModalOpen:true}),
    openModal:()=>set({isOpen:true}),
    closeModal:()=>set({isOpen:false}),
    closeInvoiceModal:()=>set({isInvoiceModalOpen:false}),
    openNewPackageModal:()=>set({isNewPackageModalOpen:true}),
    closeNewPackageModal:()=>set({isNewPackageModalOpen:false})
}))
export default useModalStore