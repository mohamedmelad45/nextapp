import { createSlice } from "@reduxjs/toolkit";


const initialState={
    count:0
}
const counterSLice = createSlice({
    name:"counter",
    initialState,
    reducers:{
increment : (state)=>{
state.count++
},
decrement:(state)=>{
state.count--
},
incrementByAmount: (state,action)=>{
    state.count=state.count + action.payload
}
    }
})
export const counterReducer = counterSLice.reducer 
export const {increment , decrement ,incrementByAmount} =  counterSLice.actions