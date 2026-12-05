"use client"
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input';
import React from 'react'
import { useForm } from 'react-hook-form';
import {zodResolver} from "@hookform/resolvers/zod"
import { Spinner } from '@/components/ui/spinner';
import { useRouter } from 'next/navigation';
import { loginSchema, loginSchemaType } from '@/schema/auth.schema';
import {signIn} from "next-auth/react"
import { toast } from 'sonner';

export default function Login() {
  const router = useRouter()
  
  const form = useForm({
    resolver:zodResolver(loginSchema),
    defaultValues:{
      email:"",
      password:""
    }
  })
  console.log(form);
  
async function handlerLogin(values:loginSchemaType){
// const data = await loginUser(values)
// if(data.message == "success"){
//   router.push("/products")

// }
// console.log(data);
const response = await signIn("credentials",{
  email:values.email,
  password:values.password,
  redirect:false,
  // callbackUrl:"/products"
})
console.log(response);

if(response?.ok){
  router.push("/products")
  toast.success("Logged in successfully 💚",{
    position:'top-center', duration:3000,
  })
}
else{
  toast.error(response?.error ,{position:"top-center" , duration:3000})
}
console.log(response);

  }

  
  return (
<main className='container p-10'>
 <div className=' text-center mb-5 space-y-3'>
   <h1 className='text-3xl font-bold'>welcome to shopMart 🛒</h1>
  <span className='text-xl font-bold '> Login now !!</span>
 </div>
  <div className="max-w-2xl mx-auto">
    <Form {...form}>
 
<form onSubmit={form.handleSubmit(handlerLogin)} className='space-y-10'>

   <FormField
    control={form.control}
    name="email"
    render={({field}) => (
        <FormItem>
        <FormLabel >Email</FormLabel>
        <FormControl>
           <Input type='email' {...field}/>
        </FormControl>

        <FormMessage />
      </FormItem>
    )}
  />
   <FormField
    control={form.control}
    name="password"
    render={({field}) => (
        <FormItem>
        <FormLabel >Password</FormLabel>
        <FormControl>
           <Input type='password' {...field}/>
        </FormControl>

        <FormMessage />
      </FormItem>
    )}
  />

    <Button className='w-full cursor-pointer'> {form.formState.isSubmitting ? <Spinner/> : "Login"} </Button>
</form>
</Form>
  </div>
</main>
  )
}

