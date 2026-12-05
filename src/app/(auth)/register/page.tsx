"use client"
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input';
import React from 'react'
import { useForm } from 'react-hook-form';
import {zodResolver} from "@hookform/resolvers/zod"
import { registerSchema, registerSchemaType } from '@/schema/auth.schema';
import { registerUser } from '@/services/auth.services';
import { Spinner } from '@/components/ui/spinner';
import { useRouter } from 'next/navigation';

export default function Register() {
  const router = useRouter()
  const form = useForm({
    resolver:zodResolver(registerSchema),
    defaultValues:{
      name:"",
      email:"",
      password:"",
      rePassword:"",
      phone:""
    }
  })
  console.log(form);
  
async function handlerRegister(values:registerSchemaType){
const data = await registerUser(values)
if(data.message == "success"){
  router.push("/login")

}
console.log(data);

  }
  return (
<main className='container p-10'>
 <div className=' text-center mb-5 space-y-3'>
   <h1 className='text-3xl font-bold'>welcome to shopMart 🛒</h1>
  <span className='text-xl font-bold '> Register now !!</span>
 </div>
  <div className="max-w-2xl mx-auto">
    <Form {...form}>
 
<form onSubmit={form.handleSubmit(handlerRegister)} className='space-y-10'>
     <FormField
    control={form.control}
    name="name"
    render={({field}) => (
        <FormItem>
        <FormLabel >Name</FormLabel>
        <FormControl>
           <Input type='text' {...field} />
        </FormControl>

        <FormMessage />
      </FormItem>
    )}
  />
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
   <FormField
    control={form.control}
    name="rePassword"
    render={({field}) => (
        <FormItem>
        <FormLabel >rePassword</FormLabel>
        <FormControl>
           <Input type='password' {...field}/>
        </FormControl>

        <FormMessage />
      </FormItem>
    )}
  />
   <FormField
    control={form.control}
    name="phone"
    render={({field}) => (
        <FormItem>
        <FormLabel >phone</FormLabel>
        <FormControl>
           <Input type='number' {...field} />
        </FormControl>

        <FormMessage />
      </FormItem>
    )}/>
    <Button className='w-full cursor-pointer'> {form.formState.isSubmitting ? <Spinner/> : "register"} </Button>
</form>
</Form>
  </div>
</main>
  )
}
