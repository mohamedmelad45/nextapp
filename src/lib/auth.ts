import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getUserToken() {
    const decodedToken = (await cookies()).get("__Secure-next-auth.session-token")?.value || // Works when deployed (production with HTTPS)
     (await cookies()).get("next-auth.session-token")?.value // Fails on localhost (development with HTTP)
   const token = await decode({token:decodedToken , secret:process.env.AUTH_SECRET!})
    return token?.token as string
}

export async function getUserId() {
    const decodedToken = (await cookies()).get("__Secure-next-auth.session-token")?.value || (await cookies()).get("next-auth.session-token")?.value 
   const token = await decode({token:decodedToken , secret:process.env.AUTH_SECRET!})
return token?.sub as string
}