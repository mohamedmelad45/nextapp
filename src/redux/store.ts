import {configureStore} from "@reduxjs/toolkit"
import { counterReducer } from "./Slices/counterSlice"
import {  productsReducer } from "./Slices/productSlice"


export const store = configureStore({
    reducer:{
        counter:counterReducer,
        product:productsReducer
    }
})

export type RootState = ReturnType< typeof store.getState >
export type AppDispatcher = typeof store.dispatch