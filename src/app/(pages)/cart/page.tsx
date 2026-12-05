"use client"
import React, {  useContext, useEffect, useMemo, useState } from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { clearUserCart, getLoggedUserCart } from '@/app/_actions/cart.action'
import CartItem from '@/components/cart/cart-item'
import {  CartI, CartProductI } from '@/interfaces/cart'
import { toast } from 'sonner'
import { Spinner } from '@/components/ui/spinner'
import Link from 'next/link'
import { cartContext } from '@/provider/cart-provider'

import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { CheckOut } from '@/components/cart/checkout'


export default function Cart() {
  const [isClearCart, setIsClearCart] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [cart , setCart] = useState<CartI | null>(null)
const {handleCart} = useContext(cartContext)

  const [cartProducts, setCartProducts] = useState<CartProductI[] | []>([])

  const totalItems = useMemo(()=>{
    return cartProducts.reduce((accu, prod)=> prod.count +accu , 0)
  },[cartProducts])
  
    const totalPrice = useMemo(()=>{
    return cartProducts.reduce((accu, prod)=> (prod.count * prod.price) +accu , 0)
  },[cartProducts])

  async function getUserCart() {
try {
      const response : CartI = await getLoggedUserCart()
      setCart(response)
    setCartProducts(response.data.products)
    
} catch (error) {
  console.log(error);
  
}finally{
  setIsLoading(false)
}
    
  }

  async function clearCart() {
try {
  setIsClearCart(true)
      const response = await clearUserCart()
    if(response.message == "success"){
      toast.success("clear done successfully" , {position:"bottom-center"})
      setCartProducts([])
      handleCart()
    }
} catch (error) {
  console.log(error);
    toast.error("Error occurs" , {position:"bottom-center"})

}finally{
  setIsClearCart(false)

}
    
  }

  useEffect(()=>{
    getUserCart()
  },[])

if(isLoading){
  return (
    <div className="flex flex-col h-screen justify-center items-center gap-4">
      <Spinner className="size-12" />
      <div className="text-center">
        <p className="text-lg font-medium">Loading your cart...</p>
        <p className="text-sm text-muted-foreground">Please wait a moment</p>
      </div>
    </div>
  )
}

    if(cartProducts.length == 0){
   return <>
    {/* <div className='flex h-screen justify-center items-center text-2xl font-bold'>
      Cart is Empty , Go to our shop <Link href={"/products"}>🛒</Link>
    </div>  */}
<Empty className='min-h-screen'>
  <EmptyHeader>
    <EmptyMedia variant="icon">
       <Link href="/products"> <ShoppingCart className="w-12 h-12 text-muted-foreground" /> </Link>
    </EmptyMedia>
    <EmptyTitle>No Products Yet</EmptyTitle>
    <EmptyDescription>
      You haven&apos;t created any products yet. Get started by adding your first product to your catalog.
    </EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button>
      <Link href="/products">Add Your First Product</Link>
    </Button>
  </EmptyContent>
</Empty>
    </>
  }

  return (
    <>


   <main>
    <div className="container p-5">
    <h1 className='font-bold text-3xl mb-2'>Shopping Cart</h1>
    <span className='text-gray-400 '>num of cart items in your cart</span>
    <div className='grid lg:grid-cols-3 gap-5  mt-3'>
      <div className=" lg:col-span-2 col-span-1 flex flex-col gap-4">
{cartProducts.map((prod)=> <React.Fragment key={prod.product._id}>
  <CartItem key={prod._id} product={prod} setCartProducts={setCartProducts} />
</React.Fragment>
)}

      </div>
            <div className="col-span-1 flex flex-col">
             <Card>
  <CardHeader>
    <CardTitle className='font-bold'>Order Summary</CardTitle>
    <div className='flex justify-between items-center mt-3'>
          <div className='space-y-3  text-gray-400'>
            <h2 className='text-sm'>Subtotal: {totalItems} </h2>
            <h2 className='text-sm'>Shopping (delivery)</h2>
          </div>
           <div className='space-y-2'>
            <h2 className='font-bold'>{totalPrice} EGP</h2>
            <h2 className='text-gray-400'>Free</h2>
           </div>
    </div>
  </CardHeader>
  <CardContent>
    <Separator />
    <div className='flex items-center justify-between mt-5'>
      <h3 className='font-bold'>Total</h3>
      <h3 className='font-bold'>{totalPrice} EGP</h3>
    </div>
  </CardContent>
  <div className='flex-col gap-3 space-y-4 p-5'>
   {cart &&  <CheckOut cartId={cart?.cartId} />}

    <Link href={"/products"}><Button className='w-full cursor-pointer' variant={'outline'}>Continue Shopping</Button></Link>
  </div>
</Card>
<Button className='ml-auto  mt-3 bg-white border text-red-500 hover:bg-gray-100' onClick={clearCart}>{isClearCart ? <Spinner/> : <> <ShoppingCart/> Clear Cart</> }</Button>
            </div>

    </div>
        </div>

   </main>
       </>

  )
}


