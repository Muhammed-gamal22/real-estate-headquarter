import { create } from "zustand";
import {Company} from '../types'
export const useCompanyStore = create<Company>((set)=>({
    companies:[],
    setCompanies:(state)=>set({companies:state})
}))