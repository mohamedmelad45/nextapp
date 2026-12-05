import * as z from "zod"

export const registerSchema = z.object({
    name:z.string().nonempty("Name is required").min(3,"Min length is 3").max(10,"Max length is 10"),
    email:z.email().nonempty("Email is required"),  // ask the mentor here something wrong
    password:z.string().nonempty("Password is required").min(6,"Min length is 6"),
    rePassword:z.string().nonempty("rePassword is required"),
    phone:z.string().nonempty("Phone is required").regex(/^01[0125][0-9]{8}$/, "phone number must be Egyption")
}).refine((data)=> data.password === data.rePassword, {
    path:["rePassword"],
    error:"Password must match rePassword"
})


export type registerSchemaType = z.infer<typeof registerSchema>


export const loginSchema = z.object({
    email:z.email().nonempty("Email is required"),  // ask the mentor here something wrong
    password:z.string().nonempty("Password is required").min(6,"Min length is 6"),
})


export type loginSchemaType = z.infer<typeof loginSchema>