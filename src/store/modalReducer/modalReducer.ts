import { createSlice } from "@reduxjs/toolkit";
const modalReducer = createSlice({
    name:"modal",
    initialState:{
        isOpen:false,
    },
    reducers:{
        openModal:(state)=>{
            state.isOpen=true
        },
        closeModal:(state)=>{
            state.isOpen=false
        }
    }
})

export const {openModal,closeModal} = modalReducer.actions
export default modalReducer.reducer
