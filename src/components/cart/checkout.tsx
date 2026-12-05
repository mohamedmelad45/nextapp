import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Spinner } from "../ui/spinner"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { checkOutSchema, checkOutSchemaType } from "@/schema/user.schema"
import { getCheckOutSession } from "@/app/_actions/orders.action"




export function CheckOut({cartId} : {cartId : string}) {

  const form = useForm({
    resolver:zodResolver(checkOutSchema),
    defaultValues:{
shippingAddress:{
    details:"",
    city:"",
    phone:""  
}
    }
  })

    async function handlerCheckOut(values:checkOutSchemaType){
        const response = await getCheckOutSession(values.shippingAddress , cartId)
        // console.log(response);
        if(response.status == "success"){
            window.location.href = response.session.url
        }
// console.log(values);

    }


  return (
    <Dialog>
      <form>
       <div className="w-full">
         <DialogTrigger asChild >
    <Button className='w-full cursor-pointer'>Proceed to Checkout</Button>
        </DialogTrigger>
       </div>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Checkout</DialogTitle>
            <DialogDescription>
             Complete the following in info for checkout
            </DialogDescription>
          </DialogHeader>  
            <Form {...form}>
 
<form onSubmit={form.handleSubmit(handlerCheckOut)} className='space-y-10'>

   <FormField
    control={form.control}
    name="shippingAddress.details"
    render={({field}) => (
        <FormItem>
        <FormLabel >Details</FormLabel>
        <FormControl>
           <Input type='text' {...field}/>
        </FormControl>

        <FormMessage />
      </FormItem>
    )}
  />
   <FormField
    control={form.control}
    name="shippingAddress.phone"
    render={({field}) => (
        <FormItem>
        <FormLabel >Phone</FormLabel>
        <FormControl>
           <Input type='tel' {...field}/>
        </FormControl>

        <FormMessage />
      </FormItem>
    )}
  />

     <FormField
    control={form.control}
    name="shippingAddress.city"
    render={({field}) => (
        <FormItem>
        <FormLabel >City</FormLabel>
        <FormControl>
           <Input type='text' {...field}/>
        </FormControl>

        <FormMessage />
      </FormItem>
    )}
  />
        <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
               <Button className=' cursor-pointer'> {form.formState.isSubmitting ? <Spinner/> : "Checkout"} </Button>

          </DialogFooter>
</form>
</Form>
  
        </DialogContent>
      </form>
    </Dialog>
  )
}
