import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
// this is a action return promise
export const fetchproducts=createAsyncThunk("products/fetchproducts",async()=>{const result=await axios.get("https://dummyjson.com/products")
    // console.log(result.data.products);
    sessionStorage.setItem("allproducts",JSON.stringify(result.data.products))
    return result.data.products
})


const productSlice=createSlice({
    name:"products",
    initialState:{
        allproducts:[],
        dummyallproducts:[],
        loading:false,
        errorMsg:""
    },
    reducers:{
        searchProduct:(state,actionByHeader)=>{
            state.allproducts = state.dummyallproducts.filter(item=>item.title.toLowerCase().includes(actionByHeader.payload))
        }
        
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchproducts.fulfilled,(state,apiResult)=>{
            state.allproducts=apiResult.payload
            state.dummyallproducts=apiResult.payload
            state.loading=false
            state.errorMsg=""

        })
         builder.addCase(fetchproducts.pending,(state)=>{
            state.allproducts=[]
            state.dummyallproducts=[]
            state.loading=true
            state.errorMsg=""

        })
         builder.addCase(fetchproducts.rejected,(state)=>{
            state.allproducts=[]
            state.dummyallproducts=[]
            state.loading=false
            state.errorMsg="api call failed"

        })

    }

})
export const {searchProduct} =productSlice.actions
export default productSlice.reducer