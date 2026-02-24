import axios from "axios";


const API=axios.create({
    baseURL:'http://localhost:4300'
})

export const loginNow=(obj)=> API.post("/users/login",obj);

export const getProducts=()=>API.get("/products");

export const addProduct=(product)=>API.post("/addproduct",product)
  
;

export default API;