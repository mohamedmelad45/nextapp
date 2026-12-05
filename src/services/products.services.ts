export async function FetchApiProducts(endpoint : string) {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}${endpoint}`,{
        method:"GET",
        headers:{
            "Content-Type" : "application/json"
        }
    })
    const data = await response.json()

    return data
}

export async function getAllProducts() {
    return await FetchApiProducts("/products")
    
}

export async function getSomeProductsHome(limit : number) {
return await FetchApiProducts(`/products?limit=${limit}`) 
}