import * as z from "zod"

export const checkOutSchema = z.object({
  shippingAddress: z.object({
      details:z.string().min(10,"Details must be at least 10 characters").max(200,"Details must be less than 200 characters"),
    phone:z.string().regex(/^01[0125][0-9]{8}$/ , "Invalid Egyptian phone number (must be 11 digits starting with 010, 011, 012, or 015)"),
    city : z.string().min(2,"City name must be at least 2 characters").regex(/^[a-zA-Z\s]+$/, "City name must contain only letters and spaces")
  })
})

export type checkOutSchemaType = z.infer<typeof checkOutSchema>