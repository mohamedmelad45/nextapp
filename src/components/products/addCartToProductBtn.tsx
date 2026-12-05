"use client"
import React, { useContext, useState } from 'react'
import { Button } from '../ui/button'
import {  ShoppingCart } from 'lucide-react'
import { addToCart } from '@/app/_actions/cart.action'
import { Spinner } from '../ui/spinner'
import { toast } from 'sonner'
import { cartContext } from '@/provider/cart-provider'



export default function AddCartToProductBtn({prodId} :{prodId:string}) {
const [isLoading, setIsLoading] = useState(false)
const {handleCart} = useContext(cartContext)
async function addProductToCart(productId:string) {
     try {
      setIsLoading(true)
      const response = await addToCart(productId)
      
      if(response.status == "success") {
        toast.success(response.message, {position: "top-center"})
        handleCart()
      }
    } catch (error) {
      console.log(error)
      toast.error("failed add product to cart", {position: "top-center"})
    } finally {
      setIsLoading(false)
    }
  }
    return (
    <>
      <Button disabled={isLoading} className='grow rounded-xl cursor-pointer w-0' onClick={()=>{addProductToCart(prodId)}}>{isLoading ? <Spinner/> : <>
      <ShoppingCart/>
      Add to Cart
      </>}</Button>

    </>
  )
}
