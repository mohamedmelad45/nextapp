export async function getAllCategories() {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/categories`,{
       method:"GET",
        headers:{
            "Content-Type" : "application/json"
        }
    })
    const data = await response.json()
    return data
}