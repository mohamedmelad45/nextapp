"use server"
import {  ShippingAddressI } from "@/interfaces/orders"
import { getUserId, getUserToken } from "@/lib/auth"

export async function getCheckOutSession(formdata : ShippingAddressI,cartId:string){
    const token = await getUserToken()
    if(!token){
        throw new Error("you are not have access to go there")
    }
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/orders/checkout-session/${cartId}?url=http://localhost:3000`,{
        method:"POST",
        headers:{
        "Content-Type" : "application/json",
                token
        },
        body:JSON.stringify(formdata)
        
    })
    const data = await response.json()
    return data
}




export async function getUserOreders() {
    const token = await getUserToken()
    if(!token) throw new Error("you are not have access to go there")
        const userId = await getUserId()
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/orders/user/${userId}`,{
        headers:{
            "Content-Type" : "application/json",
            token
        }
    })
    const data = await response.json()
return data
}