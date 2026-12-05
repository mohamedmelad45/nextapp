import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
    product : []
}
export const productActions = createAsyncThunk("products/getAllProducts" , async()=>{
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/products",{
        method:"GET",
        headers:{
            "Content-type" : "application/json"
        }
    })
    const data = await response.json()
    return data
})
const productsSlice = createSlice({
    name:"products",
    initialState,
    reducers:{},
    extraReducers(builder) {
        builder.addCase(productActions.pending , ()=>console.log("panding"))
        builder.addCase(productActions.fulfilled , (state , action)=>{
            console.log("fulfilled")
state.product = action.payload
        })
        builder.addCase(productActions.rejected , ()=>console.log("rejected"))

    },
})

export const productsReducer = productsSlice.reducer