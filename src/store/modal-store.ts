import { ModalStoreProps } from "@/types"
import {create} from "zustand"
const useModalStore = create<ModalStoreProps>((set)=>({
    isOpen:false,
    openModal:()=>set({isOpen:true}),
    closeModal:()=>set({isOpen:false})
}))
export default useModalStore