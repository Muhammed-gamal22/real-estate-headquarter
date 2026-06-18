import axios from "axios";
const apiUrl = import.meta.env.VITE_API_URL;
export const api = axios.create({
  baseURL: apiUrl,
});
export const getData = async(url:string,queryObj?:Object)=>{
  try{
    const response = await api.get(url,queryObj ? { params: queryObj } : undefined)
    return response.data
  }catch(error){
    console.log(error)
  }
}


export const postData = async (url:string,data:Object)=>{
  try{
    const response = await api.post(url,data)
    return response.data
  }catch(error){
    console.log(error)
  }
}
export const putData = async (url:string,data:Object)=>{
  try{
    const response = await api.put(url,data)
    return response.data
  }catch(error){
    console.log(error)
  }
}
export const patchData = async (url:string,data:Object)=>{
  try{
    const response = await api.patch(url,data)
    return response.data
  }catch(error){
    console.log(error)
  }
}
export const  deleteData = async(url:string)=>{
  try{
    const response = await api.delete(url)
    return response.data
  }catch(error){
    console.log(error)
  }
}