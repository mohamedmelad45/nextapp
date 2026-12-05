    "use server"
    import { getUserToken } from "@/lib/auth";

    export async function addProductsToWishlist(productId : string){
    const token = await getUserToken()
    if(!token) throw new Error("you have no access to go here")
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/wishlist` , {
        method:"POST",
        body:JSON.stringify({productId}),
        headers:{
            "Content-Type" : "application/json",
            token
        }
    })
    const data = await response.json()
    return data
    }


    export async function deleteProductFromWishlist(productId : string){
    const token = await getUserToken()
    if(!token) throw new Error("you have no access to go here")
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/wishlist/${productId}` , {
        method:"DELETE",
        headers:{
            "Content-Type" : "application/json",
            token
        }
    })

    const data = await response.json()
    return data
    }